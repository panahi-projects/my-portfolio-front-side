"use client";

import { Reorder, useDragControls } from "framer-motion";
import { useRef, useState } from "react";
import { VscAdd, VscChevronDown, VscChevronUp, VscGripper, VscTrash } from "react-icons/vsc";
import { SkillLogo } from "@/features/skills/components/SkillLogo";
import { maxSkillName, maxSkills, skillIcon } from "@/features/skills/constants/icons";
import type { Skill, SkillCategory } from "@/features/skills/types";

type Row = Skill & { id: number };
type Group = { name: string; skills: Row[] };

const iconButton =
  "inline-grid size-9 shrink-0 cursor-pointer place-items-center rounded text-lg hover:bg-[var(--color-sidebar-hover)] disabled:cursor-default disabled:opacity-25";
const input =
  "min-w-0 flex-1 rounded border border-[var(--color-border)] bg-editor px-2 py-2 focus:outline-2 focus:outline-[var(--color-accent)]";

function SkillRow({
  row,
  position,
  total,
  rename,
  remove,
  move,
}: {
  row: Row;
  position: number;
  total: number;
  rename: (name: string) => void;
  remove: () => void;
  move: (offset: number) => void;
}) {
  const drag = useDragControls();
  const label = row.name || "new skill";

  return (
    <Reorder.Item
      value={row}
      dragListener={false}
      dragControls={drag}
      className="bg-sidebar relative flex items-center gap-1 rounded py-1 sm:gap-2"
      whileDrag={{ backgroundColor: "var(--color-sidebar-hover)" }}
    >
      <span
        aria-hidden
        title="Drag to reorder"
        className="grid h-10 w-6 shrink-0 cursor-grab touch-none place-items-center select-none active:cursor-grabbing sm:w-9"
        onPointerDown={(event) => drag.start(event)}
      >
        <VscGripper className="size-5" />
      </span>
      <span className="hidden size-6 shrink-0 sm:block">
        <SkillLogo skill={row} />
      </span>
      <input
        aria-label={`Skill ${position + 1}`}
        dir="auto"
        className={input}
        required
        pattern={".*\\S.*"}
        maxLength={maxSkillName}
        placeholder="Skill name"
        value={row.name}
        onChange={(event) => rename(event.target.value)}
      />
      <div className="flex">
        <button
          type="button"
          className={iconButton}
          disabled={position === 0}
          aria-label={`Move ${label} up`}
          onClick={() => move(-1)}
        >
          <VscChevronUp />
        </button>
        <button
          type="button"
          className={iconButton}
          disabled={position === total - 1}
          aria-label={`Move ${label} down`}
          onClick={() => move(1)}
        >
          <VscChevronDown />
        </button>
        <button
          type="button"
          className={iconButton + " hover:text-red-400"}
          aria-label={`Remove ${label}`}
          onClick={remove}
        >
          <VscTrash />
        </button>
      </div>
    </Reorder.Item>
  );
}

export function SkillsEditor({
  initial,
  onChange,
}: {
  initial: string;
  onChange: (value: string) => void;
}) {
  const [groups, setGroups] = useState<Group[]>(() => {
    const categories: SkillCategory[] = JSON.parse(initial);
    return categories.map((category) => ({
      name: category.name,
      skills: category.skills.map((skill, id) => ({ ...skill, id })),
    }));
  });
  const nextId = useRef(maxSkills);

  function update(index: number, patch: Partial<Group>) {
    const updated = groups.map((group, i) => (i === index ? { ...group, ...patch } : group));
    setGroups(updated);
    onChange(
      JSON.stringify(
        updated.map((group) => ({
          name: group.name.trim(),
          skills: group.skills.map(({ name, icon }) => ({ name: name.trim(), icon })),
        }))
      )
    );
  }

  return groups.map((group, index) => {
    const { skills } = group;
    const reorder = (items: Row[]) => update(index, { skills: items });
    function move(position: number, offset: number) {
      const items = [...skills];
      const [row] = items.splice(position, 1);
      items.splice(position + offset, 0, row);
      reorder(items);
    }
    return (
      <fieldset
        key={index}
        className="bg-sidebar min-w-0 rounded-lg border border-[var(--color-border)] p-3 sm:p-5"
      >
        <legend className="px-2 font-semibold text-[var(--color-accent)]">
          {group.name || "Category"}
        </legend>
        <label className="mb-3 flex flex-wrap items-center gap-3 text-xs">
          Category name
          <input
            required
            dir="auto"
            pattern={".*\\S.*"}
            className={input + " text-sm"}
            maxLength={maxSkillName}
            value={group.name}
            onChange={(event) => update(index, { name: event.target.value })}
          />
        </label>
        <Reorder.Group axis="y" values={skills} onReorder={reorder} aria-label={group.name}>
          {skills.map((row, position) => (
            <SkillRow
              key={row.id}
              row={row}
              position={position}
              total={skills.length}
              move={(offset) => move(position, offset)}
              rename={(name) =>
                reorder(
                  skills.map((item) =>
                    item === row ? { ...row, name, icon: skillIcon(name) } : item
                  )
                )
              }
              remove={() => reorder(skills.filter((item) => item !== row))}
            />
          ))}
        </Reorder.Group>
        <button
          type="button"
          disabled={skills.length >= maxSkills}
          className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded px-2 py-2 text-[var(--color-accent)] hover:bg-[var(--color-sidebar-hover)] disabled:opacity-40"
          onClick={(event) => {
            const list = event.currentTarget.closest("fieldset");
            reorder([...skills, { id: nextId.current++, name: "", icon: "generic" }]);
            requestAnimationFrame(() =>
              list?.querySelector<HTMLInputElement>("li:last-child input")?.focus()
            );
          }}
        >
          <VscAdd /> Add skill
        </button>
      </fieldset>
    );
  });
}
