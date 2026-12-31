'use client';

import { Suspense, useCallback, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useDeckStore } from '@/store/useDeckStore';
import { TopStepper } from '@/components/layout/TopStepper';
import { BottomActionBar } from '@/components/layout/BottomActionBar';
import { Step1Purpose } from '@/components/steps/Step1Purpose';
import { Step2ColorPicker } from '@/components/steps/Step2ColorPicker';
import { Step3Typography } from '@/components/steps/Step3Typography';
import { Step4StyleSpecs } from '@/components/steps/Step4StyleSpecs';
import { Step5Output } from '@/components/steps/Step5Output';
import { normalizeHex } from '@/lib/contrast';
import { buildLocalFallbackRationale } from '@/lib/promptBuilder';
import type { GenerateDeckPayload, GeneratedDeckResult, WizardStep } from '@/types/deck';

function StudioStepSync() {
  const searchParams = useSearchParams();
  const setStep = useDeckStore((s) => s.setStep);

  useEffect(() => {
    const raw = Number(searchParams.get('step'));
    if (raw >= 1 && raw <= 5) {
      setStep(raw as WizardStep);
    }
  }, [searchParams, setStep]);

  return null;
}

export default function StudioPage() {
  const currentStep = useDeckStore((s) => s.currentStep);
  const setGenerating = useDeckStore((s) => s.setGenerating);
  const setResult = useDeckStore((s) => s.setResult);
  const setError = useDeckStore((s) => s.setError);

  const generateDeck = useCallback(async () => {
    const state = useDeckStore.getState();
    const payload: GenerateDeckPayload = {
      projectName: state.projectName.trim() || 'Untitled Project',
      purpose: state.purpose.trim() || 'Digital Product',
      audience: state.audience.trim() || 'Modern creators',
      vibe: state.vibe.trim() || 'Clean, high-contrast, modern',
      colors: {
        primary: normalizeHex(state.colors.primary, '#6366F1'),
        secondary: normalizeHex(state.colors.secondary, '#06B6D4'),
        accent: normalizeHex(state.colors.accent, '#F59E0B'),
        neutral: normalizeHex(state.colors.neutral, '#09090B'),
      },
      typography: state.typography,
      styles: state.styles.length ? state.styles : ['Minimalist Flat'],
      radius: state.radius,
      shadow: state.shadow,
    };

    setGenerating(true);
    setError(null);

    try {
      const response = await fetch('/api/generate-deck', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as GeneratedDeckResult & { error?: string };

      if (!response.ok && !data.rationale) {
        setError(data.error || 'Could not reach the deck generator. Using local spec card.');
        setResult({
          status: 'fallback',
          imageBase64: null,
          rationale: buildLocalFallbackRationale(payload),
          generatedAt: new Date().toISOString(),
        });
      } else {
        setResult(data);
        if (response.status === 429 && data.message) {
          setError(data.message);
        }
      }
    } catch {
      setError('Network error calling /api/generate-deck — showing instant HTML Spec Card.');
      setResult({
        status: 'fallback',
        imageBase64: null,
        rationale: buildLocalFallbackRationale(payload),
        generatedAt: new Date().toISOString(),
      });
    } finally {
      setGenerating(false);
    }
  }, [setError, setGenerating, setResult]);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] overflow-x-hidden flex flex-col">
      <Suspense fallback={null}>
        <StudioStepSync />
      </Suspense>
      <TopStepper />

      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="w-full"
          >
            {currentStep === 1 && <Step1Purpose />}
            {currentStep === 2 && <Step2ColorPicker />}
            {currentStep === 3 && <Step3Typography />}
            {currentStep === 4 && <Step4StyleSpecs />}
            {currentStep === 5 && <Step5Output onRegenerate={generateDeck} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomActionBar onGenerate={generateDeck} />
    </div>
  );
}
