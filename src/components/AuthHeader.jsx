import React, { useState } from 'react';
import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import Logo from './Logo';
import Magnet from './Magnet';
import { isSoundEnabled, toggleSound, playHoverSound } from '../utils/soundEffects';

/**
 * Shared dark-theme header for Login and Signup pages matching the Navbar interactions.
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
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/80 text-slate-200 hover:text-cyan-300 hover:border-cyan-500/50 shadow-sm transition-colors"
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
        <Logo theme="light" size="md" showBadge={true} />
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          data-no-sound="true"
          onClick={() => setSoundOn(toggleSound())}
          title={soundOn ? 'Mute UI sound effects' : 'Enable UI sound effects'}
          aria-label={soundOn ? 'Mute UI sound effects' : 'Enable UI sound effects'}
          className="p-2 rounded-xl bg-slate-900/80 backdrop-blur-md hover:bg-slate-800 border border-slate-700/80 text-slate-300 shadow-sm transition-colors"
        >
          {soundOn ? (
            <Volume2 className="w-4 h-4 text-cyan-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
        </button>

        <div className="text-xs sm:text-sm font-semibold text-slate-400 flex items-center gap-2">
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
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-cyan-500/20 transition-all"
            >
              {actionLabel}
            </button>
          </Magnet>
        </div>
      </div>
    </header>
  );
}
