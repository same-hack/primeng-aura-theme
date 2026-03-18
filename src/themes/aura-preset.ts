import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const AuraCustomPreset = definePreset(Aura, {
  /**
   * Minority-Report っぽいカラーを semantic トークンへマッピングした preset。
   * 目的：PrimeNG コンポーネント（Button, Panel, Card, Dialog...）の色味を一括で変える。
   *
   * ここでは colorScheme の dark / light に対して同じ色を与えていますが、
   * 必要なら light 側だけ別色にできます。
   */
  semantic: {
    colorScheme: {
      dark: {
        /* 背景（画面ベース） */
        surface: {
          0: '#020b14', // 最暗背景
          50: '#031a2c', // 背景グラデーション
          100: '#041f33', // UIベース
          200: '#062a42', // パネルベース
          300: '#083552', // hover系
          400: '#0b4063', // border近辺
          500: '#0f4d75', // UIアクセント
          600: '#135a86',
          700: '#176898',
          800: '#1b76aa',
          900: '#2186bd',
        },

        /* 主色パレット（primary 系） */
        primary: {
          50: '#e6fbff',
          100: '#ccf7ff',
          200: '#99efff',
          300: '#66e7ff',
          400: '#38d8ff',
          500: '#26c8ff', // $primary
          600: '#1faedc', // $primary-soft 相当
          700: '#198fb5',
          800: '#13718f',
          900: '#0c4f63',
        },

        /* アクセントや補助色 */
        accent: {
          500: '#1a6a98', // $accent
        },

        /* テキスト（主/薄） */
        text: {
          primary: '#cfefff', // $text-main
          dim: '#7fb3d1', // $text-dim
        },

        /* 汎用（ボーダーやハイライト等） */
        border: {
          500: 'rgba(38,200,255,0.5)', // $panel-border (rgba のまま指定可)
        },

        /* effect 用（ホバーグロー等はコンポーネントで使われる）*/
        highlight: {
          500: '#26c8ff', // $glow-hover
        },
      },

      /* light も同じ色味で良ければここに同じ定義を書きます */
      light: {
        surface: {
          0: '#020b14', // 最暗背景
          50: '#031a2c', // 背景グラデーション
          100: '#041f33', // UIベース
          200: '#062a42', // パネルベース
          300: '#083552', // hover系
          400: '#0b4063', // border近辺
          500: '#0f4d75', // UIアクセント
          600: '#135a86',
          700: '#176898',
          800: '#1b76aa',
          900: '#2186bd',
        },
        primary: {
          50: '#e6fbff',
          100: '#ccf7ff',
          200: '#99efff',
          300: '#66e7ff',
          400: '#38d8ff',
          500: '#26c8ff',
          600: '#1faedc',
          700: '#198fb5',
          800: '#13718f',
          900: '#0c4f63',
        },
        accent: { 500: '#1a6a98' },
        text: { primary: '#cfefff', dim: '#7fb3d1' },
        border: { 500: 'rgba(38,200,255,0.5)' },
        highlight: { 500: '#26c8ff' },
      },
    },
  },
});
