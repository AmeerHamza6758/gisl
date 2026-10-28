"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import AdminLayout from "@/components/layout/AdminLayout";
import Pagination from "@/components/common/Pagination";
import { useFaqsAdmin, Faq } from "@/hooks/useFaqsAdmin";
import { useEventsAdmin } from "@/hooks/useEventsAdmin";
import { Button, ArrowLeftIcon, Input, Textarea, Toggle, GlobalLoader } from "@/components/ui";
import { confirmDelete } from "@/lib/utils/confirm";

export default function FaqsPage() {
  return (
    <React.Suspense fallback={null}>
      <FaqsContent />
    </React.Suspense>
  );
}

function FaqsContent() {
  const searchParams = useSearchParams();
  const eventIdParam = searchParams?.get("eventId");
  const initialEventId = eventIdParam ? Number(eventIdParam) : undefined;

  const {
    faqs,
    isLoading,
    selectedEventId,
    setSelectedEventId,
    createFaq,
    updateFaq,
    deleteFaq,
  } = useFaqsAdmin(initialEventId);

  const { events } = useEventsAdmin();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<Faq | null>(null);
  const [viewingFaq, setViewingFaq] = useState<Faq | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isEventFaq, setIsEventFaq] = useState(false);
  const [formEventId, setFormEventId] = useState<number>(0);
  const [order, setOrder] = useState<number>(0);
  const [isActive, setIsActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const itemsPerPage = 8;
  const totalPages = Math.max(1, Math.ceil(faqs.length / itemsPerPage));
  const paginatedFaqs = faqs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const openCreateModal = () => {
    setEditingFaq(null);
    setQuestion("");
    setAnswer("");
    const defaultIsEvent = Boolean(selectedEventId);
    setIsEventFaq(defaultIsEvent);
    setFormEventId(selectedEventId || events[0]?.id || 0);
    setOrder(faqs.length);
    setIsActive(true);
    setModalOpen(true);
  };

  const openEditModal = (faq: Faq) => {
    setEditingFaq(faq);
    setQuestion(faq.question);
    setAnswer(faq.answer);
    setIsEventFaq(Boolean(faq.eventId));
    setFormEventId(faq.eventId || events[0]?.id || 0);
    setOrder(faq.order);
    setIsActive(faq.isActive);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) return;

    setSubmitting(true);
    try {
      const payload = {
        question: question.trim(),
        answer: answer.trim(),
        eventId: isEventFaq ? formEventId : null,
        order: Number(order) || 0,
        isActive,
      };

      if (editingFaq) {
        await updateFaq(editingFaq.id, payload);
      } else {
        await createFaq(payload);
      }
      setModalOpen(false);
    } catch {
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout
      title="FAQ Management"
      breadcrumbs={["Admin", "Content", "FAQs"]}
      actions={
        <Button
          onClick={openCreateModal}
          variant="primary"
          size="sm"
          showIcon={false}
        >
          + Add New FAQ
        </Button>
      }
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-montserrat font-semibold text-[26px] sm:text-[28px] leading-9 text-[#0B1F44]">
              Frequently Asked Questions
            </h2>
            <p className="font-chivo text-sm text-[#6B7280]">
              {selectedEventId
                ? `Showing FAQs for Event: ${events.find((e) => e.id === selectedEventId)?.shortName || `#${selectedEventId}`}`
                : "Showing General FAQs (Landing Page)"}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label className="font-chivo text-xs font-semibold text-[#6B7280] uppercase tracking-wider shrink-0">
              Filter by:
            </label>
            <select
              value={selectedEventId || ""}
              onChange={(e) => {
                const val = e.target.value ? Number(e.target.value) : undefined;
                setSelectedEventId(val);
                setCurrentPage(1);
              }}
              className="h-10 px-3 bg-white border border-[#D1D5DB] rounded-lg font-chivo text-sm text-[#0B1F44] outline-none cursor-pointer shadow-xs min-w-[220px]"
            >
              <option value="">General (Landing Page FAQs)</option>
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  Event: {ev.shortName || ev.name} [{ev.status}]
                </option>
              ))}
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="bg-white rounded-[24px] p-12 border border-[#E2E8F0] flex items-center justify-center">
            <GlobalLoader fullScreen={false} text="Loading FAQs..." />
          </div>
        ) : faqs.length === 0 ? (
          <div className="bg-white rounded-[24px] p-16 text-center border border-[#E2E8F0] flex flex-col items-center gap-4">
            <p className="font-chivo text-sm text-[#6B7280]">
              No FAQs found for this selection.
            </p>
            <Button onClick={openCreateModal} variant="primary" size="sm" showIcon={false}>
              Add first FAQ
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-3">
              {paginatedFaqs.map((faq) => (
                <div
                  key={faq.id}
                  className="w-full max-w-full overflow-hidden bg-white rounded-[20px] p-6 border border-[#E2E8F0] shadow-xs flex items-start justify-between gap-4 hover:border-[#1E4FB8]/30 transition-all"
                >
                  <div className="flex flex-col gap-2 min-w-0 flex-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${faq.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-500"
                          }`}
                      >
                        {faq.isActive ? "Published" : "Draft"}
                      </span>

                      {faq.eventId ? (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-300">
                          Event: {faq.event?.shortName || faq.event?.name || `#${faq.eventId}`}
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700 border border-blue-200">
                          General
                        </span>
                      )}

                      <span className="font-chivo text-xs text-[#94A3B8]">
                        Order: {faq.order}
                      </span>
                    </div>

                    <h3 className="font-montserrat font-bold text-base text-[#0B1F44] break-words">
                      {faq.question}
                    </h3>

                    <p className="font-chivo text-sm text-[#4B5563] leading-relaxed whitespace-pre-wrap break-words line-clamp-3">
                      {faq.answer}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setViewingFaq(faq)}
                      className="p-2 text-[#1E4FB8] hover:bg-[#E6EEFC] rounded-lg transition-colors cursor-pointer"
                      aria-label="View FAQ"
                      title="View FAQ"
                    >
                      <Image src="/icons/view.svg" alt="View" width={18} height={18} />
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditModal(faq)}
                      className="p-2 text-[#1E4FB8] hover:bg-[#E6EEFC] rounded-lg transition-colors cursor-pointer"
                      aria-label="Edit FAQ"
                      title="Edit FAQ"
                    >
                      <Image src="/icons/edit.svg" alt="Edit" width={18} height={18} />
                    </button>

                    <button
                      type="button"
                      onClick={async () => {
                        const confirmed = await confirmDelete({
                          title: "Delete FAQ?",
                          message: "Are you sure you want to permanently delete this FAQ item from the website?",
                          itemName: faq.question,
                          confirmText: "Yes, Delete FAQ",
                        });
                        if (confirmed) {
                          deleteFaq(faq.id);
                        }
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      aria-label="Delete FAQ"
                      title="Delete FAQ"
                    >
                      <Image src="/icons/delete.svg" alt="Delete" width={18} height={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {faqs.length > itemsPerPage && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={faqs.length}
                itemsPerPage={itemsPerPage}
                onPageChange={setCurrentPage}
                itemLabel="FAQs"
              />
            )}
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-[24px] shadow-2xl p-6 sm:p-8 flex flex-col gap-6 border border-[#E2E8F0] max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#F1F5F9]">
              <h2 className="font-montserrat font-bold text-xl text-[#0B1F44]">
                {editingFaq ? "Edit FAQ" : "Create New FAQ"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-[#94A3B8] hover:text-[#0B1F44] p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-chivo text-sm">
              <div className="flex flex-col gap-1.5">
                <label className="font-chivo font-medium text-xs text-[#0B1F44] uppercase tracking-wider">
                  FAQ Type
                </label>
                <select
                  value={isEventFaq ? "EVENT" : "GENERAL"}
                  onChange={(e) => {
                    const isEvt = e.target.value === "EVENT";
                    setIsEventFaq(isEvt);
                    if (isEvt && !formEventId) {
                      setFormEventId(selectedEventId || events[0]?.id || 0);
                    }
                  }}
                  className="h-11 px-3 bg-white border border-[#D1D5DB] rounded-lg font-chivo text-sm text-[#0B1F44] outline-none cursor-pointer"
                >
                  <option value="GENERAL">General (Landing Page FAQ)</option>
                  <option value="EVENT">Event-Specific FAQ</option>
                </select>
              </div>

              {isEventFaq && (
                <div className="flex flex-col gap-1.5">
                  <label className="font-chivo font-medium text-xs text-[#0B1F44] uppercase tracking-wider">
                    Select Event
                  </label>
                  <select
                    value={formEventId || ""}
                    onChange={(e) => setFormEventId(Number(e.target.value))}
                    required
                    className="h-11 px-3 bg-white border border-[#D1D5DB] rounded-lg font-chivo text-sm text-[#0B1F44] outline-none cursor-pointer"
                  >
                    <option value="">-- Choose an Event --</option>
                    {events.map((ev) => (
                      <option key={ev.id} value={ev.id}>
                        {ev.name} ({ev.shortName}) · [{ev.status}]
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <Input
                label="Question"
                required
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g. How are scholarship selections made?"
              />

              <Textarea
                label="Answer"
                required
                rows={4}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Comprehensive explanation..."
              />

              <Input
                label="Display Order"
                type="number"
                value={order}
                onChange={(e) => setOrder(Number(e.target.value))}
                helperText="Lower numbers appear first"
              />

              <div className="pt-2">
                <Toggle
                  id="isActive"
                  label="Publish to website immediately"
                  checked={isActive}
                  onChange={(v) => setIsActive(v)}
                />
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#F1F5F9]">
                <Button
                  type="button"
                  variant="outline-gray"
                  size="md"
                  iconPosition="left"
                  icon={<ArrowLeftIcon size={18} />}
                  onClick={() => setModalOpen(false)}
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={submitting}
                  showIcon={false}
                >
                  {submitting ? "Saving..." : editingFaq ? "Save Changes" : "Save FAQ"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {viewingFaq && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white w-full max-w-2xl max-h-[calc(100vh-32px)] overflow-y-auto rounded-[24px] shadow-2xl p-6 sm:p-8 flex flex-col gap-6 border border-[#E2E8F0]">
            <div className="flex items-start justify-between pb-4 border-b border-[#F1F5F9] gap-4">
              <div className="flex flex-col gap-1.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                      viewingFaq.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {viewingFaq.isActive ? "Published" : "Draft"}
                  </span>

                  {viewingFaq.eventId ? (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-300">
                      Event: {viewingFaq.event?.shortName || viewingFaq.event?.name || `#${viewingFaq.eventId}`}
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700 border border-blue-200">
                      General (Landing Page)
                    </span>
                  )}

                  <span className="font-chivo text-xs text-[#94A3B8]">
                    Display Order: {viewingFaq.order}
                  </span>
                </div>
                <h2 className="font-montserrat font-bold text-xl text-[#0B1F44] leading-snug break-words">
                  {viewingFaq.question}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setViewingFaq(null)}
                className="text-[#94A3B8] hover:text-[#0B1F44] p-1 cursor-pointer transition-colors shrink-0"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-chivo text-xs font-semibold text-[#0B1F44] uppercase tracking-wider">
                Answer Content
              </span>
              <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] font-chivo text-sm text-[#334155] leading-relaxed whitespace-pre-wrap break-words">
                {viewingFaq.answer}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#F1F5F9]">
              <Button
                type="button"
                variant="ghost"
                size="md"
                showIcon={false}
                onClick={() => setViewingFaq(null)}
              >
                Close
              </Button>
              <Button
                type="button"
                variant="primary"
                size="md"
                showIcon={false}
                onClick={() => {
                  const f = viewingFaq;
                  setViewingFaq(null);
                  openEditModal(f);
                }}
              >
                Edit FAQ
              </Button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
