import { useMutation } from "@tanstack/react-query";
import { api, type ContactMessageInput, type ContactMessageResponse } from "@shared/routes";

export function useCreateContactMessage() {
  return useMutation({
    mutationFn: async (data: ContactMessageInput): Promise<ContactMessageResponse> => {
      const res = await fetch(api.contact.create.path, {
        method: api.contact.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to send message");
      }
      
      return api.contact.create.responses[201].parse(await res.json());
    },
  });
}
