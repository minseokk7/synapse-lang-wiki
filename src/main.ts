import { mount } from 'svelte';
import '@fontsource-variable/jetbrains-mono';
import './app.css';
import App from './App.svelte';

const target = document.getElementById('app');

if (!target) {
  throw new Error('앱 마운트 대상(#app)을 찾을 수 없습니다.');
}

// SSG 정적 프리렌더링 본문을 Svelte 앱 마운트 직전에 정리해 중복 렌더링 방지
target.replaceChildren();
mount(App, { target });
