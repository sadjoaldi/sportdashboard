import { useEffect, useState } from "react";

export default function useFetch<T>(
  asyncFunction: () => Promise<T>,
  deps: any[] = []
) {
  // Implementation of the hook
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const isMounted = true;

    const fetchData = async () => {
      setLoading(true);
      setError("");

      try {
        const results = await asyncFunction();
        if (isMounted) {
          setData(results);
        }
      } catch (err: any) {
        setError(err.message || "Une erreur est survenue");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();
  }, deps);

  return { data, loading, error };
}
