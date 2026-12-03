export const createParser: () => bigint;
export const setCallbacks: (
  handle: bigint,
  onBrainData?: (values: number[], hwVersion: number, temperature: number) => void,
  onRawBatch?: (samples: number[]) => void,
  onGravity?: (x: number, y: number, z: number) => void,
  onQuaternion?: (q0: number, q1: number, q2: number, q3: number) => void,
  onRRInterval?: (rr: number[]) => void,
) => void;
export const parseBytes: (handle: bigint, data: ArrayBuffer) => void;
export const resetParser: (handle: bigint) => void;
export const setDeviceMode: (handle: bigint, mode: number) => void;
export const destroyParser: (handle: bigint) => void;
