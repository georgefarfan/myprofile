import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { TagFilter, type TagFilterLabels } from "@/components/blog/TagFilter";

const labels: TagFilterLabels = {
  button: "Filtros",
  clearAll: "Limpiar",
  removeTag: (tag) => `Quitar ${tag}`,
  appliedTitle: "Aplicados",
};

const tags = [
  { tag: "angular", count: 3 },
  { tag: "sdd", count: 1 },
];

afterEach(() => cleanup());

describe("TagFilter", () => {
  it("muestra solo el botón y el número de filtros cuando está cerrado", () => {
    render(
      <TagFilter
        tags={tags}
        selected={["angular"]}
        onToggle={vi.fn()}
        onClear={vi.fn()}
        labels={labels}
      />,
    );

    expect(screen.getByRole("button", { name: /Filtros/ })).toBeTruthy();
    expect(screen.queryByText("#3")).toBeNull();
  });

  it("despliega los tags con su número de posts al pulsar el botón", () => {
    render(
      <TagFilter
        tags={tags}
        selected={[]}
        onToggle={vi.fn()}
        onClear={vi.fn()}
        labels={labels}
      />,
    );

    const button = screen.getByRole("button", { name: /Filtros/ });
    expect(button.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(button);

    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("#3")).toBeTruthy();
    expect(screen.getByText("#1")).toBeTruthy();
  });

  it("llama a onToggle con el tag al pulsarlo", () => {
    const onToggle = vi.fn();
    render(
      <TagFilter
        tags={tags}
        selected={[]}
        onToggle={onToggle}
        onClear={vi.fn()}
        labels={labels}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Filtros/ }));
    fireEvent.click(screen.getByRole("button", { pressed: false, name: /angular/ }));

    expect(onToggle).toHaveBeenCalledWith("angular");
  });

  it("muestra los filtros aplicados como chips y permite quitar uno", () => {
    const onToggle = vi.fn();
    render(
      <TagFilter
        tags={tags}
        selected={["angular"]}
        onToggle={onToggle}
        onClear={vi.fn()}
        labels={labels}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Filtros/ }));
    fireEvent.click(screen.getByRole("button", { name: "Quitar angular" }));

    expect(onToggle).toHaveBeenCalledWith("angular");
  });

  it("limpia todos los filtros con el botón de limpiar", () => {
    const onClear = vi.fn();
    render(
      <TagFilter
        tags={tags}
        selected={["angular", "sdd"]}
        onToggle={vi.fn()}
        onClear={onClear}
        labels={labels}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Filtros/ }));
    fireEvent.click(screen.getByRole("button", { name: "Limpiar" }));

    expect(onClear).toHaveBeenCalledTimes(1);
  });
});
