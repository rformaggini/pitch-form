import React, { useState } from "react";
import { useForm } from "react-hook-form";
import "./Form.css";
import Field from "../Field/Field";
import Button from "../Button/Button";
import { fetchMockResponse } from "../../api/mockApi";

const Form = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [result, setResult] = useState({ headline: "", subhead: "", body: "" });

  const onSubmit = async (data) => {
    setResult({ headline: "", subhead: "", body: "" });

    // Build mock structured response
    const mockResponse = await fetchMockResponse(data);

    // Streaming simulation
    const fields = Object.keys(mockResponse);
    let fieldIndex = 0;
    let charIndex = 0;

    const interval = setInterval(() => {
      const field = fields[fieldIndex];
      const text = mockResponse[field];

      if (charIndex < text.length) {
        setResult((prev) => ({
          ...prev,
          [field]: prev[field] + (text[charIndex] ? text[charIndex] : ""),
        }));
        charIndex++;
      } else {
        fieldIndex++;
        charIndex = 0;
        if (fieldIndex >= fields.length) {
          clearInterval(interval);
          reset(); // clear form fields after finished
        }
      }
    }, 40);
  };

  return (
    <form className="custom-form p-6" onSubmit={handleSubmit(onSubmit)}>
      <Field
        label="Company"
        name="company"
        register={register}
        required
        maxLength={100}
      />
      {errors.company && <p className="text-red-500">Company is required</p>}

      <Field
        label="Problem"
        name="problem"
        register={register}
        required
        maxLength={500}
      />
      {errors.problem && <p className="text-red-500">Problem is required</p>}

      <Field
        label="Solution"
        name="solution"
        register={register}
        required
        maxLength={600}
      />
      {errors.solution && <p className="text-red-500">Solution is required</p>}

      <Field
        label="Ask"
        name="ask"
        register={register}
        required
        maxLength={600}
      />
      {errors.ask && <p className="text-red-500">Ask is required</p>}

      <Field
        label="Tone"
        name="tone"
        register={register}
        required
        type="select"
        options={[
          "Professional",
          "Friendly",
          "Concise",
          "Enthusiastic",
          "Confident",
        ]}
      />
      {errors.tone && <p className="text-red-500">Tone is required</p>}

      <Button type="submit">Submit</Button>

      {/* Result Section */}
      <div className="result mt-6 p-4 border rounded">
        {result.headline && (
          <h2 className="text-xl font-bold mb-2">{result.headline}</h2>
        )}
        {result.subhead && (
          <h3 className="text-lg font-semibold mb-2 text-gray-600">
            {result.subhead}
          </h3>
        )}
        {result.body && (
          <p className="text-base leading-relaxed whitespace-pre-line">
            {result.body}
          </p>
        )}
      </div>
    </form>
  );
};

export default Form;
