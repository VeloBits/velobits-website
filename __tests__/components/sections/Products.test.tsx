import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Products from "@/components/sections/Products";
import { products } from "@/lib/site-content";

describe("Products", () => {
  it("renders the section with id 'products'", () => {
    render(<Products />);
    expect(document.getElementById("products")).toBeInTheDocument();
  });

  it("renders the section eyebrow", () => {
    render(<Products />);
    expect(screen.getByText(/Our Products/i)).toBeInTheDocument();
  });

  it("features Revon first, as the coming-soon product", () => {
    render(<Products />);
    expect(products[0].id).toBe("revon");
    expect(screen.getByRole("heading", { name: "Revon" })).toBeInTheDocument();
    expect(screen.getByText("Coming Soon", { selector: "span" })).toBeInTheDocument();
  });

  it("renders the Revon description, features, tags and waitlist CTA", () => {
    render(<Products />);
    expect(screen.getByText(/puts every rider in a group on one live map/i)).toBeInTheDocument();
    expect(screen.getByText(/One-tap SOS that alerts the whole group/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Join the Revon Waitlist/i })).toHaveAttribute(
      "href",
      "#waitlist"
    );
    expect(screen.getByText("#Motorcycles")).toBeInTheDocument();
  });

  it("hides archived products: FixMyText is kept in the data but not shown", () => {
    render(<Products />);
    expect(products.find((p) => p.id === "fixmytext")?.archived).toBe(true);
    expect(screen.queryByRole("heading", { name: "FixMyText" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Open FixMyText/i })).not.toBeInTheDocument();
  });

  it("no longer has the In the Lab or Velobits Suite cards", () => {
    render(<Products />);
    expect(screen.queryByText(/In the Lab/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Velobits Suite/i)).not.toBeInTheDocument();
    expect(products.map((p) => p.id)).toEqual(["revon", "fixmytext"]);
  });
});
