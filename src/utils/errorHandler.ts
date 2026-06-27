export const handleApiError = (
  err: any,
  setFieldErrors?: (errors: Record<string, string>) => void,
  setError?: (msg: string) => void,
  defaultMessage = "Terjadi kesalahan sistem."
) => {
  if (err.response?.status === 422 && err.response?.data?.errors) {
    // It's a Laravel Validation Error
    const errors = err.response.data.errors;
    const formattedErrors: Record<string, string> = {};
    
    // Extract the first error message for each field
    Object.keys(errors).forEach(key => {
      formattedErrors[key] = errors[key][0];
    });
    
    if (setFieldErrors) {
      setFieldErrors(formattedErrors);
    }
    
    if (setError) {
      setError(err.response.data.message || 'Silakan periksa kembali isian form Anda.');
    }
  } else {
    // It's a generic or server error
    const msg = err.response?.data?.message || defaultMessage;
    if (setError) {
      setError(msg);
    } else {
      alert(msg);
    }
  }
};

export const getInputClass = (hasError: boolean) => {
  const base = "w-full bg-white border rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 transition-all placeholder:text-slate-400";
  if (hasError) {
    return `${base} border-red-300 focus:border-red-500 focus:ring-red-500/20`;
  }
  return `${base} border-slate-200 focus:border-primary-500 focus:ring-primary-500/20`;
};
