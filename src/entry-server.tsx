import { renderToString } from 'react-dom/server';
import { App, routes, pageMeta } from './App';

export { routes, pageMeta };
export const render = (url: string) => renderToString(<App url={url} />);
