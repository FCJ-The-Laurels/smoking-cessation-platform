import React from 'react';
import PropTypes from 'prop-types';

export const Stepper = ({ total, current, className='' }) => {
  const pct = ((current-1)/(total-1))*100;
  return (
    <div className={`w-full ${className}`}> 
      <div className="flex items-center justify-between mb-2">
        {Array.from({length: total}).map((_,i)=>(
          <div key={i} className={`flex-1 flex items-center ${i<total-1?'mr-2':''}`}> 
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 ${i+1<=current?'bg-forest-600 text-white border-forest-600':'border-neutral-300 text-neutral-500 bg-white'}`}>{i+1}</div>
          </div>
        ))}
      </div>
      <div className="relative h-2 bg-neutral-200 rounded-full overflow-hidden">
        <div className="absolute inset-y-0 left-0 bg-forest-500 transition-all" style={{width:`${pct}%`}} />
      </div>
      <p className="sr-only">Bước {current} trên {total}</p>
    </div>
  );
};

Stepper.propTypes = {
  total: PropTypes.number.isRequired,
  current: PropTypes.number.isRequired,
  className: PropTypes.string,
};

export default Stepper;
