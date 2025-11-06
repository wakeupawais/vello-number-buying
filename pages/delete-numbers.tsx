import { homeStyles as styles } from "../constants/style";
import PageWrapper from "@/components/PageWrapper";
import { useState } from "react";
import Button from "@/components/Button";
import { showSuccessToast, showErrorToast, showWarningToast } from "../utils/utilityFunctions";
import Link from "next/link";
import Container from "@/components/Container";
import useAuthenticated from "@/hooks/useAuthenticated";
import { HOME_PAGE } from "@/constants/pageUrls";

export default function DeleteNumbers() {
  const [phoneNumbersText, setPhoneNumbersText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    deleted: number;
    notFound: string[];
    errors?: string[];
  } | null>(null);

  useAuthenticated();

  const handleDelete = async () => {
    if (!phoneNumbersText.trim()) {
      showWarningToast("Please enter at least one phone number");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      // Parse phone numbers from textarea
      // Support multiple formats: comma-separated, newline-separated, or space-separated
      const numbers = phoneNumbersText
        .split(/[,\n\r]+/)
        .map((num) => num.trim())
        .filter((num) => num.length > 0);

      if (numbers.length === 0) {
        showWarningToast("No valid phone numbers found");
        setLoading(false);
        return;
      }

      const response = await fetch("/api/deleteNumbersByPhone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumbers: numbers }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        showSuccessToast(
          `Successfully deleted ${data.deleted} number(s)`
        );
        setResult({
          deleted: data.deleted,
          notFound: data.notFound || [],
          errors: data.errors,
        });
        // Clear the textarea after successful deletion
        setPhoneNumbersText("");
      } else {
        showErrorToast(data.result || "Failed to delete numbers");
        setResult({
          deleted: data.deleted || 0,
          notFound: data.notFound || [],
          errors: data.errors,
        });
      }
    } catch (error: any) {
      showErrorToast(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper title="Delete Phone Numbers">
      <Container>
        <div className="md:p-10 flex justify-center items-center min-h-[100svh]">
          <div className={styles.home__wrapper}>
            <div className="text-white flex flex-col gap-4">
              <h1 className="text-2xl leading-tight">
                Delete Phone Numbers
              </h1>
              <p className="text-sm text-gray-400">
                Paste phone numbers below (one per line, or comma-separated).
                Numbers can be in any format (e.g., 5101234567, +15101234567, (510) 123-4567)
              </p>
            </div>

            <div className="flex flex-col gap-2 w-full">
              <label className="text-white">Phone Numbers</label>
              <textarea
                value={phoneNumbersText}
                onChange={(e) => setPhoneNumbersText(e.target.value)}
                placeholder="5101234567&#10;5101234568&#10;5101234569&#10;Or: 5101234567, 5101234568, 5101234569"
                className="p-4 outline-none border bg-black text-white rounded-md focus:bg-white focus:text-black transition min-h-[200px] resize-y font-mono"
                disabled={loading}
              />
              <p className="text-xs text-gray-400">
                {phoneNumbersText.split(/[,\n\r]+/).filter((n) => n.trim().length > 0).length} number(s) detected
              </p>
            </div>

            <div className="flex justify-center items-start pt-3 gap-3">
              <Button
                title="Delete Numbers"
                onClick={handleDelete}
                isLoading={loading}
                disabled={!phoneNumbersText.trim() || loading}
                className="py-2 px-4 md:py-2 rounded-lg w-[180px] bg-red-600 border border-red-600 text-white hover:bg-red-700 hover:text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <Link href={HOME_PAGE}>
                <Button
                  title="Back to Home"
                  className="py-2 px-4 md:py-2 rounded-lg w-[180px] bg-gray-600 border border-gray-600 text-white hover:bg-gray-700 hover:text-white transition"
                />
              </Link>
            </div>

            {result && (
              <div className="mt-6 p-4 bg-gray-800 rounded-md border border-gray-700">
                <h3 className="text-white font-semibold mb-2">Deletion Results:</h3>
                <div className="text-green-400 mb-2">
                  ✓ Successfully deleted: {result.deleted} number(s)
                </div>
                {result.notFound && result.notFound.length > 0 && (
                  <div className="text-yellow-400 mb-2">
                    ⚠ Not found ({result.notFound.length}): {result.notFound.slice(0, 5).join(", ")}
                    {result.notFound.length > 5 && ` and ${result.notFound.length - 5} more...`}
                  </div>
                )}
                {result.errors && result.errors.length > 0 && (
                  <div className="text-red-400">
                    ✗ Errors ({result.errors.length}): {result.errors.slice(0, 3).join("; ")}
                    {result.errors.length > 3 && ` and ${result.errors.length - 3} more...`}
                  </div>
                )}
              </div>
            )}

            <Link href="/numbers">
              <h2 className="text-primary text-lg underline pt-2 text-center">
                View Active Numbers
              </h2>
            </Link>
          </div>
        </div>
      </Container>
    </PageWrapper>
  );
}

