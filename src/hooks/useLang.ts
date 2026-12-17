import { useContext } from 'react';
import { LangContext } from '../contexts/lang-context';

export const useLang = () => useContext(LangContext);
