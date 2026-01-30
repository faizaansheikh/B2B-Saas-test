import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast, { Toaster } from "react-hot-toast";
import { fetchCaseDetail, updateCaseStatus } from "../api";

type CaseData = {
  id: number;
  name: string;
  status: string;
  reason?: string;
  createdAt: string;
};

type FormValues = {
  newStatus: "new" | "in_review" | "approved" | "rejected";
  reason?: string;
};

const CaseDetail: React.FC = () => {
  const { caseId } = useParams();
  const [caseData, setCaseData] = useState<CaseData | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { newStatus: "new", reason: "" },
  });

  const selectedStatus = watch("newStatus");
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const data = fetchCaseDetail(caseId);
      if (!data) {
        toast.error("Case not found");
      } else {

        setCaseData(data);
        reset({
          newStatus: data.status as FormValues["newStatus"],
          reason: "",
        });

      }
      setLoading(false);
    }, 500); 
  }, [caseId, reset]);


  const onSubmit = (formData: FormValues) => {
    if (!caseData) return;

    setSubmitLoading(true);
    setTimeout(() => {
      const res = updateCaseStatus(caseId, formData);

      if (res.success && res.data) {
        toast.success("Status updated successfully!");
        setCaseData(res.data || null);
        reset({ newStatus: res.data.status as FormValues["newStatus"], reason: "" });

      } else {
        toast.error(res.message || 'Error updating case');
      }

      setSubmitLoading(false);
    }, 800);
  };

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading case details...
      </div>
    );
  }

  if (!caseData) {
    return (
      <div className="p-6 text-center text-red-500">Case not found</div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded-lg">
      <Toaster position="top-right" />
      <h1 className="text-2xl font-bold mb-4">Case Details</h1>

      <div className="mb-4 space-y-1">
        <p>
          <span className="font-semibold">Case ID:</span> {caseData.id}
        </p>
        <p>
          <span className="font-semibold">Entity Name:</span> {caseData.name}
        </p>
        <p>
          <span className="font-semibold">Current Status:</span>{" "}
          <span
            className={`font-bold ${caseData.status === "rejected"
              ? "text-red-500"
              : caseData.status === "approved"
                ? "text-green-500"
                : "text-yellow-500"
              }`}
          >
            {caseData.status}
          </span>
        </p>
        
        <p>
          <span className="font-semibold">Created At:</span>{" "}
          {new Date(caseData.createdAt).toLocaleString()}
        </p>
      </div>

      <hr className="my-4" />

      <h2 className="text-xl font-semibold mb-2">Update Status</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">New Status</label>
          <select
            {...register("newStatus", { required: "Select a status" })}
            className="w-full border rounded px-3 py-2"
          >
            <option value="new">New</option>
            <option value="in_review">In Review</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
          {errors.newStatus && (
            <p className="text-red-500 text-sm mt-1">
              {errors.newStatus.message}
            </p>
          )}
        </div>

        {selectedStatus === "rejected" && (
          <div>
            <label className="block mb-1 font-medium">Reason</label>
            <textarea
              {...register("reason", {
                required:
                  selectedStatus === "rejected"
                    ? "Reason is required when rejecting"
                    : false,
                minLength: {
                  value: 10,
                  message: "Reason must be at least 10 characters",
                },
              })}
              className="w-full border rounded px-3 py-2"
              rows={4}
            />
            {errors.reason && (
              <p className="text-red-500 text-sm mt-1">
                {errors.reason.message}
              </p>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={submitLoading}
          className={`px-4 py-2 rounded font-semibold text-white ${submitLoading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-500 hover:bg-blue-600"
            }`}
        >
          {submitLoading ? "Updating..." : "Update Status"}
        </button>
      </form>
    </div>
  );
};

export default CaseDetail;
