import { data } from "../mockData";


export const fetchCases = () => {
    return data;
};

export const fetchCaseDetail = (id: unknown) => {
    const record = data.find((x) => x.id === Number(id));
    return record || null;
};

type UpdateStatusPayload = {
    newStatus: "new" | "in_review" | "approved" | "rejected";
    reason?: string;
};


export const updateCaseStatus = (
    id: unknown,
    payload: UpdateStatusPayload
) => {
    const record = data.find((x) => x.id === Number(id));
    if (!record) {
        return { success: false, message: "Case not found" };
    }
    if (payload.newStatus === record.status) {
        return { success: false, message: "New status must be different" };
    }
    if (payload.newStatus === "rejected") {
        if (!payload.reason || payload.reason.length < 10) {
            return { success: false, message: "Reason must be at least 10 chars" };
        }
    }

    record.status = payload.newStatus;
    if (payload.reason) {
        record.reason = payload.reason;
    }

    return { success: true, data: record };
};
