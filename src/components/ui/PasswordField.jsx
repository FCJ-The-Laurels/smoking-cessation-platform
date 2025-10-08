import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { InputField } from './InputField.jsx';

export const PasswordField = ({ id, value, onChange, label = 'Mật khẩu', error, helper, variant='default', ...props }) => {
  const [show, setShow] = useState(false);
  return (
    <InputField
      id={id}
      type={show ? 'text' : 'password'}
      label={label}
      value={value}
      onChange={onChange}
      error={error}
      helper={helper}
      variant={variant}
      rightIcon={
        <button
          type="button"
          onClick={()=>setShow(s=>!s)}
          aria-label={show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
          className="text-neutral-500 hover:text-neutral-700 transition"
        >
          {show ? <FiEyeOff /> : <FiEye />}
        </button>
      }
      inputClassName="pr-12"
      {...props}
    />
  );
};

PasswordField.propTypes = {
  id: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  label: PropTypes.node,
  error: PropTypes.string,
  helper: PropTypes.node,
  variant: PropTypes.string,
};

export default PasswordField;
