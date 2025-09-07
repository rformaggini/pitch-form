import React from "react";
import "./Field.css";
import Input from "../Input/Input";

const Field = ({
  label,
  name,
  register,
  required,
  maxLength,
  type = "text",
  options,
}) => {
  return (
    <div className="field mb-4">
      <label className="block mb-1" htmlFor={name}>
        {label}
      </label>
      {type === "select" ? (
        <select
          id={name}
          className="custom-input p-2 w-full"
          {...register(name, { required, maxLength })}
        >
          <option value="">Select {label}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : (
        <Input
          id={name}
          label={label}
          {...register(name, { required, maxLength })}
          maxLength={maxLength}
        />
      )}
    </div>
  );
};

export default Field;
