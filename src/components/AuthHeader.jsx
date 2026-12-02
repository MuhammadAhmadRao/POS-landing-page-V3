import React, { useState } from 'react';
import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import Logo from './Logo';
import Magnet from './Magnet';
import { isSoundEnabled, toggleSound, playHoverSound } from '../utils/soundEffects';

/**
 * Shared header for Login and Signup pages matching the landing page Navbar interactions.
 */
export default function AuthHeader({ onNavigate, promptText, actionLabel, targetPage }) {
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  return (
    <header className="relative z-20 max-w-6xl w-full mx-auto flex items-center justify-between py-2 px-2">
      <Magnet
        padding={36}
        magnetStrength={3.5}
        scale={1.03}
        onActiveChange={(active) => active && playHoverSound()}
      >
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/80 backdrop-blur-md border border-slate-200/80 text-slate-700 hover:text-blue-600 hover:border-blue-200 shadow-2xs transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-wider hidden sm:inline">
            Back to Overview
          </span>
        </button>
      </Magnet>

      <div
        onClick={() => onNavigate('landing')}
        className="cursor-pointer transition-transform hover:scale-[1.02]"
      >
        <Logo size="md" showBadge={true} />
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          data-no-sound="true"
          onClick={() => setSoundOn(toggleSound())}
          title={soundOn ? 'Mute UI sound effects' : 'Enable UI sound effects'}
          aria-label={soundOn ? 'Mute UI sound effects' : 'Enable UI sound effects'}
          className="p-2 rounded-xl bg-white/80 backdrop-blur-md hover:bg-white border border-slate-200/80 text-slate-600 shadow-2xs transition-colors"
        >
          {soundOn ? (
            <Volume2 className="w-4 h-4 text-blue-600" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-400" />
          )}
        </button>

        <div className="text-xs sm:text-sm font-semibold text-slate-600 flex items-center gap-1.5">
          <span className="hidden md:inline">{promptText}</span>
          <Magnet
            padding={34}
            magnetStrength={3.5}
            scale={1.04}
            onActiveChange={(active) => active && playHoverSound()}
          >
            <button
              type="button"
              onClick={() => onNavigate(targetPage)}
              className="px-3.5 py-1.5 rounded-xl bg-white/90 hover:bg-blue-600 text-blue-600 hover:text-white border border-blue-200 hover:border-blue-600 font-bold text-xs sm:text-sm shadow-2xs transition-all"
            >
              {actionLabel}
            </button>
          </Magnet>
        </div>
      </div>
    </header>
  );
}

