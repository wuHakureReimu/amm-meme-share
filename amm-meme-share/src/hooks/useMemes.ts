import { useContext } from 'react';
import { MemeContext } from '../context/MemeContext';

export const useMemes = () => useContext(MemeContext);