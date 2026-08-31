"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Menu from "@/components/Menu";
import Catalog from "@/components/Catalog";
import Filters from "@/components/Filters";
import Footer from "@/components/Footer";

const CatalogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filters, setFilters] = useState<Record<string, string>>({});

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category || null);
    setFilters({});
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header variant="solid" />

      <div className="flex flex-row flex-grow pt-16">
        <Menu
          onCategorySelect={handleCategorySelect}
          selectedCategory={selectedCategory}
        />

        <div className="flex-grow min-w-0">
          <Filters
            categoryId={selectedCategory}
            onFilterChange={setFilters}
          />
          <Catalog selectedCategory={selectedCategory} filters={filters} />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CatalogPage;
