"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

type SoundGraph = {
  ctx: AudioContext;
  out: GainNode;
  osc: OscillatorNode;
  noise: AudioBufferSourceNode;
};

function createNoise(ctx: AudioContext) {
  const bufferSize = 2 * ctx.sampleRate;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i += 1) {
    output[i] = (Math.random() * 2 - 1) * 0.28;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  return source;
}

export function AmbientSoundToggle() {
  const graphRef = useRef<SoundGraph | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("tama:sound");
    if (saved === "on") setEnabled(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("tama:sound", enabled ? "on" : "off");
  }, [enabled]);

  useEffect(() => {
    if (!enabled) {
      const graph = graphRef.current;
      graphRef.current = null;
      if (graph) {
        try {
          graph.noise.stop();
          graph.osc.stop();
        } catch {}
        try {
          graph.ctx.close();
        } catch {}
      }
      return;
    }

    const ctx = new AudioContext();
    void ctx.resume();

    const out = ctx.createGain();
    out.gain.value = 0.015;
    out.connect(ctx.destination);

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = 52;

    const noise = createNoise(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;

    const shimmer = ctx.createBiquadFilter();
    shimmer.type = "peaking";
    shimmer.frequency.value = 240;
    shimmer.Q.value = 0.9;
    shimmer.gain.value = 2.2;

    const bed = ctx.createGain();
    bed.gain.value = 0.6;

    noise.connect(filter);
    filter.connect(shimmer);
    shimmer.connect(bed);
    osc.connect(bed);
    bed.connect(out);

    noise.start();
    osc.start();

    graphRef.current = { ctx, out, osc, noise };

    return () => {
      try {
        noise.stop();
        osc.stop();
      } catch {}
      try {
        ctx.close();
      } catch {}
    };
  }, [enabled]);

  return (
    <Button
      type="button"
      variant="glass"
      size="icon"
      aria-label={enabled ? "Mute ambient sound" : "Enable ambient sound"}
      onClick={() => setEnabled((value) => !value)}
      className="h-10 w-10"
    >
      {enabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
    </Button>
  );
}

