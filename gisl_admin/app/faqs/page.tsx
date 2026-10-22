"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import AdminLayout from "@/components/layout/AdminLayout";
import Pagination from "@/components/ui/Pagination";
import { useFaqsAdmin, Faq, CreateFaqDto } from "@/hooks/useFaqsAdmin";
import Button from "@/components/ui/Button";

export default function FaqsPage() {
  const searchParams = useSearchParams();
  const { faqs, isLoading, createFaq, updateFaq, deleteFaq } = useFaqsAdmin();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<Faq | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [order, setOrder] = useState<number>(0);
  const [isActive, setIsActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const itemsPerPage = 8;
  const totalPages = Math.max(1, Math.ceil(faqs.length / itemsPerPage));
  const paginatedFaqs = faqs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    if (searchParams?.get("action") === "add") {
      openCreateModal();
    }
  }, [searchParams]);

  const openCreateModal = () => {
    setEditingFaq(null);
    setQuestion("");
    setAnswer("");
    setOrder(faqs.length);
    setIsActive(true);
    setModalOpen(true);
  };

  const openEditModal = (faq: Faq) => {
    setEditingFaq(faq);
    setQuestion(faq.question);
    setAnswer(faq.answer);
    setOrder(faq.order);
    setIsActive(faq.isActive);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) return;

    setSubmitting(true);
    try {
      const payload: CreateFaqDto = {
        question: question.trim(),
        answer: answer.trim(),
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
        <div className="flex items-center justify-between">
          <span className="font-chivo text-xs text-[#6B7280]">
            Total FAQs: {faqs.length} ({faqs.filter((f) => f.isActive).length} published)
          </span>
        </div>

        {isLoading ? (
          <div className="bg-white rounded-[24px] p-16 text-center text-sm font-chivo text-[#6B7280] border border-[#E2E8F0]">
            Loading FAQs...
          </div>
        ) : faqs.length === 0 ? (
          <div className="bg-white rounded-[24px] p-16 text-center border border-[#E2E8F0] flex flex-col items-center gap-4">
            <p className="font-chivo text-sm text-[#6B7280]">
              No FAQs have been added yet.
            </p>
            <Button onClick={openCreateModal} variant="primary" size="sm" showIcon={false}>
              Create First FAQ
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4">
              {paginatedFaqs.map((faq) => (
                <div
                  key={faq.id}
                  className="bg-white rounded-[20px] p-6 border border-[#E2E8F0] shadow-xs flex flex-col sm:flex-row sm:items-start justify-between gap-6 hover:border-[#1E4FB8]/30 transition-all"
                >
                  <div className="flex flex-col gap-2 min-w-0 flex-1">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                          faq.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {faq.isActive ? "Published" : "Draft"}
                      </span>
                      <span className="font-chivo text-xs text-[#94A3B8]">
                        Order: {faq.order}
                      </span>
                    </div>

                    <h3 className="font-montserrat font-bold text-base text-[#0B1F44]">
                      {faq.question}
                    </h3>

                    <p className="font-chivo text-sm text-[#4B5563] leading-relaxed whitespace-pre-wrap">
                      {faq.answer}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditModal(faq)}
                      className="p-2 text-[#1E4FB8] hover:bg-[#E6EEFC] rounded-lg transition-colors cursor-pointer"
                      aria-label="Edit FAQ"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm("Delete this FAQ permanently?")) {
                          deleteFaq(faq.id);
                        }
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      aria-label="Delete FAQ"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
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
          <div className="bg-white w-full max-w-lg rounded-[24px] shadow-2xl p-6 sm:p-8 flex flex-col gap-6 border border-[#E2E8F0]">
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
                <label className="font-semibold text-[#0B1F44]">Question *</label>
                <input
                  type="text"
                  required
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="e.g. How are scholarship selections made?"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#D1D5DB] focus:border-2 focus:border-[#1E4FB8] outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-semibold text-[#0B1F44]">Answer *</label>
                <textarea
                  required
                  rows={4}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Comprehensive explanation..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[#D1D5DB] focus:border-2 focus:border-[#1E4FB8] outline-none resize-y"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-semibold text-[#0B1F44]">Display Order</label>
                <input
                  type="number"
                  value={order}
                  onChange={(e) => setOrder(Number(e.target.value))}
                  className="w-full px-4 py-2 rounded-xl border border-[#D1D5DB] focus:border-2 focus:border-[#1E4FB8] outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 rounded text-[#1E4FB8]"
                />
                <label htmlFor="isActive" className="font-medium text-[#0B1F44] cursor-pointer">
                  Publish to website immediately
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#F1F5F9]">
                <Button
                  type="button"
                  variant="ghost"
                  size="md"
                  showIcon={false}
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={submitting}
                  showIcon={false}
                >
                  {submitting ? "Saving..." : editingFaq ? "Update FAQ" : "Save FAQ"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
