import React, { useMemo, useState } from 'react';
import { Platform, StyleSheet, Text, TextStyle, View } from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';
import {
  buildKatexDocumentHtml,
  formatSimpleMathText,
  hasComplexLatex,
} from '../utils/katexHtml';

export interface MathRendererProps {
  content: string;
  style?: TextStyle;
  className?: string;
  /** Bắt buộc dùng KaTeX WebView offline kể cả với công thức ngắn */
  forceKatex?: boolean;
  /** Gợi ý nền sáng/tối để chọn màu chữ mặc định khi className không ghi rõ */
  variant?: 'dark' | 'light';
}

const CLASS_COLOR_MAP: Record<string, string> = {
  'text-white': '#ffffff',
  'text-foreground': '#0f172a',
  'text-muted-foreground': '#526277',
  'text-primary': '#0b5cc4',
  'text-info': '#0b5cc4',
  'text-success': '#047857',
  'text-warning': '#b45309',
  'text-destructive': '#dc2626',
  'text-accent-foreground': '#c2410c',
  'text-slate-100': '#f1f5f9',
  'text-slate-200': '#e2e8f0',
  'text-slate-300': '#cbd5e1',
  'text-slate-400': '#94a3b8',
  'text-slate-500': '#64748b',
  'text-slate-600': '#475569',
  'text-slate-700': '#334155',
  'text-slate-800': '#1e293b',
  'text-slate-900': '#0f172a',
  'text-emerald-700': '#047857',
  'text-rose-700': '#be123c',
};

function inferTextStyle(className = '', style?: TextStyle, variant: 'dark' | 'light' = 'light') {
  const tokens = className.split(/\s+/);
  let color = variant === 'light' ? '#0f172a' : '#f1f5f9';
  let fontSize = 14;
  let lineHeight = 1.5;
  let fontWeight = '400';

  for (const t of tokens) {
    if (CLASS_COLOR_MAP[t]) color = CLASS_COLOR_MAP[t];
    if (t === 'text-[11px]') fontSize = 11;
    else if (t === 'text-xs') fontSize = 12.5;
    else if (t === 'text-sm') fontSize = 14;
    else if (t === 'text-base') fontSize = 16;
    else if (t === 'text-lg') fontSize = 18;
    else if (t === 'font-medium') fontWeight = '500';
    else if (t === 'font-semibold') fontWeight = '600';
    else if (t === 'font-bold') fontWeight = '700';
    else if (t === 'font-black') fontWeight = '800';
    else if (t === 'leading-relaxed') lineHeight = 1.58;
    else if (t === 'leading-tight') lineHeight = 1.28;
  }

  const flat = style ? StyleSheet.flatten(style) : undefined;
  if (flat?.color && typeof flat.color === 'string') color = flat.color;
  if (flat?.fontSize) fontSize = flat.fontSize;
  if (flat?.lineHeight && fontSize > 0) lineHeight = flat.lineHeight / fontSize;
  if (flat?.fontWeight) fontWeight = String(flat.fontWeight);

  return { color, fontSize, lineHeight, fontWeight };
}

function renderInlineBoldText(text: string, style?: TextStyle, className?: string) {
  const formatted = formatSimpleMathText(text);
  if (!formatted.includes('**')) {
    return (
      <Text style={style} className={className}>
        {formatted}
      </Text>
    );
  }
  const parts = formatted.split(/(\*\*[^*]+\*\*)/g);
  return (
    <Text style={style} className={className}>
      {parts.map((part, idx) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <Text key={idx} style={{ fontWeight: '700' }}>
            {part.slice(2, -2)}
          </Text>
        ) : (
          part
        )
      )}
    </Text>
  );
}

/**
 * MathRenderer Hybrid Offline:
 * - Văn bản thường & ký hiệu đơn giản => native <Text> siêu nhanh (0ms, không tạo WebView thừa).
 * - Biểu thức LaTeX phức tạp (phân số, hệ PT, vectơ, căn lồng, \subset vs \subseteq...)
 *   => KaTeX 0.18.0 offline nhúng sẵn font woff2 base64 bên trong WebView tự co chiều cao.
 */
export const MathRenderer: React.FC<MathRendererProps> = ({
  content,
  style,
  className,
  forceKatex = false,
  variant = 'light',
}) => {
  const useKatex = useMemo(
    () => Platform.OS !== 'web' && (forceKatex || hasComplexLatex(content)),
    [content, forceKatex]
  );

  const inferred = useMemo(
    () => inferTextStyle(className, style, variant),
    [className, style, variant]
  );

  const lineCountEstimate = useMemo(() => {
    if (!content) return 1;
    const explicitLines = content.split('\n').length;
    const wrapEstimate = Math.ceil(content.length / 44);
    return Math.max(explicitLines, Math.min(wrapEstimate, 8));
  }, [content]);

  const [webHeight, setWebHeight] = useState<number>(() =>
    Math.max(24, Math.ceil(lineCountEstimate * inferred.fontSize * inferred.lineHeight))
  );
  const [webFailed, setWebFailed] = useState(false);

  const html = useMemo(() => {
    if (!useKatex) return '';
    return buildKatexDocumentHtml(content, inferred);
  }, [useKatex, content, inferred]);

  if (!content) return null;

  if (!useKatex || webFailed) {
    return renderInlineBoldText(content, style, className);
  }

  const handleMessage = (event: WebViewMessageEvent) => {
    try {
      const payload = JSON.parse(event.nativeEvent.data);
      const nextHeight = Number(payload?.height);
      if (Number.isFinite(nextHeight) && nextHeight > 12 && Math.abs(nextHeight - webHeight) > 1) {
        setWebHeight(nextHeight);
      }
    } catch {
      // Bỏ qua message không phải chiều cao
    }
  };

  return (
    <View style={{ width: '100%', height: webHeight, backgroundColor: 'transparent' }}>
      <WebView
        originWhitelist={['*']}
        source={{ html }}
        style={{ flex: 1, backgroundColor: 'transparent' }}
        scrollEnabled={false}
        bounces={false}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        androidLayerType="hardware"
        javaScriptEnabled
        domStorageEnabled={false}
        onMessage={handleMessage}
        onError={() => setWebFailed(true)}
        setSupportMultipleWindows={false}
      />
    </View>
  );
};

export default MathRenderer;
