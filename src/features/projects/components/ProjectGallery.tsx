"use client";

import { useState, type ReactNode } from "react";
import { FiGrid, FiList } from "react-icons/fi";
import type { ProjectLabels } from "@/features/projects/types";
import styles from "./Projects.module.css";

export function ProjectGallery({
  labels,
  children,
}: {
  labels: ProjectLabels;
  children: ReactNode;
}) {
  const [list, setList] = useState(false);

  return (
    <section aria-labelledby="work-heading" className="mt-9">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 id="work-heading" className="text-base font-semibold @lg:text-xl">
          {labels.selectedWork}
        </h2>
        <div className={styles.toggle}>
          <button
            type="button"
            aria-label={labels.grid}
            aria-pressed={!list}
            onClick={() => setList(false)}
          >
            <FiGrid />
          </button>
          <button
            type="button"
            aria-label={labels.list}
            aria-pressed={list}
            onClick={() => setList(true)}
          >
            <FiList />
          </button>
        </div>
      </div>
      <div className={list ? styles.list : "grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-3"}>
        {children}
      </div>
    </section>
  );
}
