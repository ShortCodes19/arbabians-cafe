"use client";

import { MenuItem } from "@/data/menu";
import { supabase } from "@/lib/supabase";
import React, { useEffect, useState } from "react";

type AdminItem = MenuItem & { is_available: boolean };

const formatPrice = (value: number) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const inputClass =
  "w-full rounded-lg border border-espresso/20 bg-white px-3 py-2 text-sm text-espresso focus:outline-none focus:ring-2 focus:ring-gold";

const ItemsPanel = () => {
  const [items, setItems] = useState<AdminItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [updateError, setUpdateError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const loadItems = async () => {
      const { data, error } = await supabase
        .from("menu_items")
        .select("*")
        .order("name");

      if (error) {
        setLoadError(error.message);
        setLoading(false);
        return;
      }

      setItems(data ?? []);
      setLoading(false);
    };

    void loadItems();
  }, []);

  const categories = Array.from(new Set(items.map((i) => i.category)));

  const handleToggle = async (item: AdminItem) => {
    const { error } = await supabase
      .from("menu_items")
      .update({ is_available: !item.is_available })
      .eq("id", item.id);

    if (error) {
      setUpdateError(error.message);
      return;
    }

    setUpdateError("");
    setItems((prev) =>
      prev.map((i) =>
        i.id === item.id ? { ...i, is_available: !i.is_available } : i,
      ),
    );
  };

  const resetForm = () => {
    setName("");
    setCategory("");
    setPrice("");
    setDescription("");
    setImage("");
    setFormError("");
    setEditingId(null);
    setShowForm(false);
  };

  const startEdit = (item: AdminItem) => {
    setEditingId(item.id);
    setName(item.name);
    setCategory(item.category);
    setPrice(String(item.price));
    setDescription(item.description ?? "");
    setImage(item.image ?? "");
    setFormError("");
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    const priceNumber = Number(price);
    if (!name.trim() || !category || !priceNumber || priceNumber <= 0) {
      setFormError("Name, category and a valid price are required.");
      return;
    }

    const values = {
      name: name.trim(),
      category,
      price: priceNumber,
      description: description.trim(),
      image: image.trim() || null,
    };

    setSaving(true);

    if (editingId === null) {
      const { data, error } = await supabase
        .from("menu_items")
        .insert(values)
        .select()
        .single();
      setSaving(false);

      if (error) {
        setFormError(error.message);
        return;
      }
      setItems((prev) => [...prev, data as AdminItem]);
    } else {
      const { error } = await supabase
        .from("menu_items")
        .update(values)
        .eq("id", editingId);
      setSaving(false);

      if (error) {
        setFormError(error.message);
        return;
      }
      setItems((prev) =>
        prev.map((i) => (i.id === editingId ? { ...i, ...values } : i)),
      );
    }

    resetForm();
  };

  if (loading) {
    return (
      <div className="flex h-60 items-center justify-center">
        <div className="h-16 w-16 rounded-full border-t-espresso border-4 animate-spin border-l-cream border-b-cream border-r-cream" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-6 flex items-center justify-between gap-3">
        <h2 className="font-heading text-3xl font-bold text-espresso md:text-4xl">
          Items
        </h2>
        <div className="flex items-center gap-3">
          <button
            onClick={() => (showForm ? resetForm() : setShowForm(true))}
            className="rounded-full bg-espresso px-4 py-2 text-sm font-semibold text-cream cursor-pointer transition-colors hover:bg-coffee"
          >
            {showForm ? "Cancel" : "+ Add item"}
          </button>
          <p className="rounded-full bg-gold px-4 py-2 text-sm font-semibold">
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
        </div>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="mb-8 grid gap-3 rounded-2xl bg-cream p-5 md:grid-cols-2"
        >
          <input
            className={inputClass}
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <select
            className={inputClass}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            className={inputClass}
            placeholder="Price (e.g. 1300)"
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
            className={inputClass}
            placeholder="Image URL (optional)"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
          <textarea
            className={`${inputClass} md:col-span-2`}
            placeholder="Description"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          {formError && (
            <p
              className="text-sm font-medium text-red-700 md:col-span-2"
              role="alert"
            >
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-espresso px-4 py-3 text-sm font-semibold text-gold cursor-pointer transition-colors hover:bg-coffee disabled:cursor-not-allowed disabled:opacity-60 md:col-span-2"
          >
            {saving
              ? "Saving..."
              : editingId === null
                ? "Add item"
                : "Edit item"}
          </button>
        </form>
      )}

      {updateError && (
        <p className="mb-4 text-red-700" role="alert">
          Couldn&apos;t update item: {updateError}
        </p>
      )}

      {loadError ? (
        <p className="rounded-2xl bg-cream p-6 text-red-700" role="alert">
          Couldn&apos;t load items: {loadError}
        </p>
      ) : (
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className={`flex items-center gap-4 rounded-2xl border border-gold/20 bg-espresso p-4 text-cream shadow-lg shadow-espresso/20 ${
                item.is_available ? "" : "opacity-60"
              }`}
            >
              {item.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-20 shrink-0 rounded-xl object-cover"
                />
              )}

              <div className="min-w-0 flex-1">
                <h3 className="truncate font-heading text-lg font-bold">
                  {item.name}
                </h3>
                <p className="text-sm text-cream/70">{item.category}</p>
                <p className="font-semibold text-gold">
                  Rs. {formatPrice(item.price)}
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-2">
                <button
                  onClick={() => startEdit(item)}
                  className="rounded-full border border-gold px-3 py-1 text-xs font-bold uppercase text-gold cursor-pointer transition-colors hover:bg-gold hover:text-espresso"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleToggle(item)}
                  className={`rounded-full px-3 py-1 text-xs font-bold uppercase cursor-pointer transition-colors ${
                    item.is_available
                      ? "bg-gold text-espresso hover:bg-cream"
                      : "bg-cream/20 text-cream hover:bg-cream/40"
                  }`}
                >
                  {item.is_available ? "Hide" : "Show"}
                </button>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
};

export default ItemsPanel;
