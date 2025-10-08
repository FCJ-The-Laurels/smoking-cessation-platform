import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';

const ToastCtx = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const remove = useCallback(function removeToast(id){
    setToasts(prev => prev.filter(item => item.id !== id));
  },[]);
  const push = useCallback(function pushToast(msg, type='default', ttl=3000){
    const id = Date.now() + Math.random();
    setToasts(prev => prev.concat({ id, msg, type }));
    if(ttl){
      window.setTimeout(function autoRemove(){ remove(id); }, ttl);
    }
  },[remove]);
  const value = useMemo(() => ({ push }), [push]);
  return (
    <ToastCtx.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 space-y-2 z-[200] max-w-sm">
        {toasts.map(t => (
          <div key={t.id} className={`px-4 py-3 rounded-lg shadow bg-white border-l-4 ${t.type==='error' ? 'border-red-500' : t.type==='success' ? 'border-forest-500' : 'border-teal-500'}`}> 
            <div className="flex items-start gap-3">
              <span className="text-sm text-neutral-700 flex-1">{t.msg}</span>
              <button onClick={()=>remove(t.id)} className="text-neutral-400 hover:text-neutral-600">×</button>
            </div>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
};

ToastProvider.propTypes = { children: PropTypes.node };

export const useToastContext = () => useContext(ToastCtx);
