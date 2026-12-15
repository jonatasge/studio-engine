import './styles/main.css';
import { StudioEngineApp } from './ui/app';

const appRoot = document.getElementById('app');
if (appRoot) {
  new StudioEngineApp(appRoot);
}
