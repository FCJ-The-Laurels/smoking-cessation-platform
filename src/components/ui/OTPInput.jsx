import React, { useRef } from 'react';
import PropTypes from 'prop-types';

export const OTPInput = ({ value, length = 6, onChange, idPrefix='otp', error }) => {
  const refs = useRef([]);
  const vals = value.padEnd(length, '');

  const handleChange = (i, v) => {
    const digit = v.replace(/\D/g,'').slice(-1);
    const next = value.split('');
    next[i] = digit;
    const joined = next.join('').replace(/undefined/g,'').slice(0,length);
    onChange(joined);
    if (digit && i < length - 1) refs.current[i+1]?.focus();
  };
  const handleKey = (i, e) => {
    if (e.key === 'Backspace' && !value[i] && i>0) refs.current[i-1]?.focus();
    if (e.key === 'ArrowLeft' && i>0) refs.current[i-1]?.focus();
    if (e.key === 'ArrowRight' && i<length-1) refs.current[i+1]?.focus();
  };

  return (
    <div className="flex justify-between gap-2" role="group" aria-label="Mã OTP">
      {Array.from({length}).map((_,i)=>(
        <input
          key={i}
          ref={el=>refs.current[i]=el}
          id={`${idPrefix}-${i}`}
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={vals[i]||''}
          onChange={e=>handleChange(i,e.target.value)}
          onKeyDown={e=>handleKey(i,e)}
          className={`w-12 h-14 text-center text-lg font-semibold rounded-xl border ${error? 'border-rose-400 focus:ring-rose-300 focus:border-rose-500':'border-neutral-300 focus:ring-mint-300 focus:border-mint-400'} focus:ring-2 transition`}
          aria-invalid={!!error || undefined}
        />
      ))}
    </div>
  );
};

OTPInput.propTypes = {
  value: PropTypes.string.isRequired,
  length: PropTypes.number,
  onChange: PropTypes.func.isRequired,
  idPrefix: PropTypes.string,
  error: PropTypes.string,
};

export default OTPInput;
