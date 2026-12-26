import { useEffect, useRef, useState } from 'react';
import { Copy, Download, Share2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useI18n } from '@/i18n/LocaleContext';
import { trackEvent } from '@/lib/analytics';
import { SITE } from '@/lib/seo';
import { lessonPath, type Lesson } from './catalog';
import { useClassText } from './progress';
import { Scene } from './Scene';
import { experiment } from './experiments';

interface ShareProps {
  lesson: Lesson;
  pass: number;
}
type QR = { draw: (ctx: CanvasRenderingContext2D, text: string, x: number, y: number, size: number) => void };
let qr: Promise<QR> | undefined;

// 复用每日地理挑战的本地编码器，图片与二维码都在本机生成。
function encoder() {
  if (!qr)
    qr = new Promise<QR>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = '/games/geodaily/qr.js';
      script.onload = () => resolve((window as Window & { GeoDailyQR?: QR }).GeoDailyQR!);
      script.onerror = () => {
        qr = undefined;
        reject(new Error('QR'));
      };
      document.head.appendChild(script);
    });
  return qr;
}

function useLinks({ lesson, pass }: ShareProps) {
  const { lang } = useI18n();
  const path = lessonPath(lesson) + (['ebb', 'town'].includes(lesson.slug) ? '?g=' + pass : '');
  const url = SITE + (lang === 'zh-hant' ? '/zh-hant' : '') + path;
  // Version 3-M 的上限是 42 个 ASCII 字节。长地址的二维码回落到同题简中页。
  return { url, code: url.length <= 42 ? url : SITE + path };
}

export function ClassQR(props: ShareProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { code, url } = useLinks(props);
  const tr = useClassText();
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    encoder()
      .then((lib) => {
        const ctx = ref.current?.getContext('2d');
        if (active && ctx) lib.draw(ctx, code, 0, 0, 296);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, [code]);
  return error ? (
    <span className="break-all">{url}</span>
  ) : (
    <figure className="text-center">
      <canvas
        ref={ref}
        width="296"
        height="296"
        className="mx-auto w-[148px] rounded-lg"
        aria-label={tr('本课二维码')}
      />
      <figcaption className="text-sm text-muted-foreground">
        {tr(code === url ? '扫码做同一道题' : '扫码做同一道题（简中）')}
      </figcaption>
    </figure>
  );
}

export default function ShareLesson({ lesson, pass }: ShareProps) {
  const { code, url } = useLinks({ lesson, pass });
  const { t } = useI18n();
  const tr = useClassText();
  const [message, setMessage] = useState('');
  const illustration = useRef<HTMLDivElement>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setMessage('已复制实验链接');
      trackEvent('classroom_share', { lesson: lesson.slug, method: 'copy' });
    } catch {
      setMessage('请选中上面的链接复制');
    }
  };
  const poster = async () => {
    const svg = illustration.current?.querySelector('svg');
    if (!svg) return;
    try {
      const ctx = document.createElement('canvas').getContext('2d');
      if (!ctx) throw new Error('canvas');
      ctx.canvas.width = 1080;
      ctx.canvas.height = 1280;
      const clone = svg.cloneNode(true) as SVGSVGElement;
      clone.setAttribute('width', '1440');
      clone.setAttribute('height', '700');
      const image = new Image();
      image.src =
        'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone));
      await image.decode();
      ctx.fillStyle = '#f4f8fe';
      ctx.fillRect(0, 0, 1080, 1280);
      ctx.fillStyle = '#2462cc';
      ctx.font = 'bold 36px sans-serif';
      ctx.fillText(t('brand.name') + '  /  ' + t('nav.classroom'), 64, 90);
      ctx.fillStyle = '#112849';
      ctx.font = 'bold 54px sans-serif';
      const title = tr(lesson.title);
      ctx.fillText(title.slice(0, 16), 64, 196);
      ctx.fillText(title.slice(16), 64, 270);
      ctx.drawImage(image, 0, 342, 1080, 525);
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText(tr('轮到你做实验了'), 64, 1041);
      ctx.font = '32px sans-serif';
      ctx.fillText(tr('扫码预测结果，再亲手验证。'), 64, 1108);
      ctx.fillStyle = '#426487';
      ctx.fillText('planetgis.cn', 64, 1192);
      (await encoder()).draw(ctx, code, 720, 916, 296);
      const link = document.createElement('a');
      link.download = lesson.slug + '-planetgis.png';
      link.href = ctx.canvas.toDataURL('image/png');
      link.click();
      trackEvent('classroom_share', { lesson: lesson.slug, method: 'poster' });
      setMessage('挑战卡已生成');
    } catch {
      setMessage('无法生成图片，请复制链接');
    }
  };
  return (
    <Dialog onOpenChange={() => setMessage('')}>
      <DialogTrigger className="geo-button">
        <Share2 size={17} />
        {tr('分享挑战')}
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto">
        <DialogTitle>{tr(lesson.title)}</DialogTitle>
        <DialogDescription>{tr('好友会从同一组初始条件开始实验。分享内容不含答案或个人记录。')}</DialogDescription>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div ref={illustration} className="w-56 overflow-hidden rounded-xl">
            <Scene slug={lesson.slug} value={experiment(lesson.slug, pass).start} pass={pass} predicting />
          </div>
          <ClassQR lesson={lesson} pass={pass} />
        </div>
        <input
          className="w-full min-w-0 rounded-lg border bg-muted p-3 text-sm"
          value={url}
          aria-label={tr('实验链接')}
          readOnly
          onFocus={(e) => e.target.select()}
        />
        <div className="flex flex-wrap gap-2">
          <button type="button" className="geo-button primary" onClick={copy}>
            <Copy size={16} />
            {tr('复制链接')}
          </button>
          <button type="button" className="geo-button" onClick={poster}>
            <Download size={16} />
            {tr('保存挑战卡')}
          </button>
        </div>
        <span role="status" className="text-sm">
          {tr(message)}
        </span>
      </DialogContent>
    </Dialog>
  );
}
