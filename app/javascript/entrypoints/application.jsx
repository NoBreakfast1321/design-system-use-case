import React from "react";
import { createRoot } from "react-dom/client";

const modules = import.meta.glob("../../components/**/*.tsx");

function mountReactComponents() {
  const elements = document.querySelectorAll(".react-component");

  elements.forEach(async (el) => {
    const componentPath = el.dataset.component;
    const props = el.dataset.props ? JSON.parse(el.dataset.props) : {};

    const importPath = Object.keys(modules).find((key) =>
      key.endsWith(`${componentPath}.tsx`),
    );

    if (!importPath) {
      console.error(
        `[react_component] Componente não encontrado: ${componentPath}`,
      );

      return;
    }

    const module = await modules[importPath]();
    const Component = module[componentPath];
    const root = createRoot(el);

    root.render(<Component {...props} />);
  });
}

document.addEventListener("DOMContentLoaded", mountReactComponents);
