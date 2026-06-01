"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

type Props = {
  event: Parameters<typeof track>[0];
  props?: Parameters<typeof track>[1];
};

export function TrackPageView({ event, props }: Props) {
  useEffect(() => {
    track(event, props);
  }, [event, props]);

  return null;
}
