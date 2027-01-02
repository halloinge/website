import { createElement } from 'react';
import { CodeIcon, HouseIcon, StackIcon } from '@phosphor-icons/react/ssr';
import { loader } from 'fumadocs-core/source';
import { docs } from '../.source/server';

const icons: Record<string, typeof HouseIcon> = {
  home: HouseIcon,
  technical: StackIcon,
  api: CodeIcon,
};

export const source = loader({
  baseUrl: '/',
  source: docs.toFumadocsSource(),
  icon(name) {
    if (name && icons[name]) return createElement(icons[name], { 'aria-hidden': true });
  },
});
