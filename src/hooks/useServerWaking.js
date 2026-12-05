import { useEffect, useState } from 'react';
import { onServerWaking } from '../services/api';
// true enquanto alguma requisição está aguardando o backend do Render acordar.
export default function useServerWaking() {
  const [waking, setWaking] = useState(false);
  useEffect(() => onServerWaking(setWaking), []);
  return waking;
}
