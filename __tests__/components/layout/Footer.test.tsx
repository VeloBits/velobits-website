import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Footer from "@/components/layout/Footer";

describe("Footer", () => {
  it("renders the Velobits brand name", () => {
    render(<Footer />);
    expect(screen.getByText("Velobits")).toBeInTheDocument();
  });

  it("renders the Velobits logo image", () => {
    render(<Footer />);
    expect(screen.getByAltText("Velobits")).toBeInTheDocument();
  });

  it("renders the brand description", () => {
    render(<Footer />);
    expect(screen.getByText(/Software that works for you/)).toBeInTheDocument();
  });

  it("renders the current year in copyright", () => {
    render(<Footer />);
    expect(screen.getByText(new RegExp(String(new Date().getFullYear())))).toBeInTheDocument();
  });

  it("renders the copyright notice", () => {
    render(<Footer />);
    expect(screen.getByText(/All rights reserved/)).toBeInTheDocument();
  });

  it("renders Products link group with links", () => {
    render(<Footer />);
    expect(screen.getByText("Products")).toBeInTheDocument();
    expect(screen.getByText("Revon")).toHaveAttribute("href", "/#revon");
    expect(screen.queryByText("FixMyText")).not.toBeInTheDocument();
    expect(screen.getByText("Community Pulse")).toBeInTheDocument();
    expect(screen.queryByText("Roadmap")).not.toBeInTheDocument();
  });

  it("renders Company link group", () => {
    render(<Footer />);
    expect(screen.getByText("Company")).toBeInTheDocument();
    expect(screen.getByText("About")).toBeInTheDocument();
    expect(screen.queryByText("Blog")).not.toBeInTheDocument();
    expect(screen.getByText("Join Waitlist")).toBeInTheDocument();
    expect(screen.getByText("Contact")).toHaveAttribute("href", "mailto:support@velobits.dev");
  });

  it("renders Legal link group", () => {
    render(<Footer />);
    expect(screen.getByText("Legal")).toBeInTheDocument();
    expect(screen.getByText("Velobits Privacy Policy")).toHaveAttribute("href", "/legal/privacy");
    expect(screen.getByText("Revon Privacy Policy")).toHaveAttribute("href", "/app/revon/privacy");
    expect(screen.getByText("Revon Terms of Service")).toHaveAttribute("href", "/app/revon/terms");
    expect(screen.getByText("Revon Account Deletion")).toHaveAttribute(
      "href",
      "/app/revon/delete-account"
    );
    expect(screen.getByText("Cookie Policy")).toHaveAttribute("href", "/legal/cookies");
    expect(screen.getByText("RevonCompanion Privacy Policy")).toHaveAttribute(
      "href",
      "/app/revon-companion/privacy"
    );
    expect(screen.getByText("RevonCompanion Terms of Service")).toHaveAttribute(
      "href",
      "/app/revon-companion/terms"
    );
    expect(screen.getByText("Payment Policy")).toHaveAttribute("href", "/legal/payments");
  });

  it("renders social links with aria labels", () => {
    render(<Footer />);
    expect(screen.getByLabelText("GitHub")).toBeInTheDocument();
  });

  it("has correct href for social links", () => {
    render(<Footer />);
    expect(screen.getByLabelText("GitHub")).toHaveAttribute(
      "href",
      "https://github.com/VeloBits/velobits-website"
    );
  });

  it("renders the Made by the Velobits team footer line", () => {
    render(<Footer />);
    expect(screen.getByText(/Made by the Velobits team/)).toBeInTheDocument();
  });

  it("renders as a footer element", () => {
    render(<Footer />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});
