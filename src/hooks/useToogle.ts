import { useCallback, useState } from "react";

export const useToogle = (initialValue = false) => {
  const [state, setState] = useState(initialValue);
  const toogle = useCallback(() => setState((prevValue) => !prevValue), []);
  
  return [state, toogle] as const
}