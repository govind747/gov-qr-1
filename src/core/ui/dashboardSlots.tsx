import type { ReactNode } from 'react';

const slots = new Map<string, ReactNode>();

export function registerDashboardSlot(id: string, node: ReactNode) {
  slots.set(id, node);
}

export function DashboardSlot({ id }: { id: string }) {
  const node = slots.get(id);
  return node ? <>{node}</> : null;
}
