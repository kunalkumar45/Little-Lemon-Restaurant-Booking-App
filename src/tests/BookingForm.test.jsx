import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookingForm from "../components/BookingForm.jsx";

const props = {
  availableTimes: ["17:00", "18:00", "19:00"],
  onDateChange: vi.fn(),
  onSubmit: vi.fn(() => true),
  minDate: "2026-01-01",
};

describe("BookingForm", () => {
  it("renders the booking fields with accessible labels", () => {
    render(<BookingForm {...props} />);
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
  });

  it("shows validation messages when submitted empty", async () => {
    const user = userEvent.setup();
    render(<BookingForm {...props} />);
    await user.click(
      screen.getByRole("button", { name: /reserve your table/i }),
    );
    expect(
      await screen.findByText("Please enter your name."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Enter a valid email address."),
    ).toBeInTheDocument();
    expect(props.onSubmit).not.toHaveBeenCalled();
  });

  it("submits valid booking information", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn(() => true);
    render(<BookingForm {...props} onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText(/full name/i), "Alex Morgan");
    await user.type(
      screen.getByLabelText(/email address/i),
      "alex@example.com",
    );
    await user.type(screen.getByLabelText(/phone number/i), "5551234567");
    await user.selectOptions(screen.getByLabelText(/choose time/i), "18:00");
    await user.click(
      screen.getByRole("button", { name: /reserve your table/i }),
    );
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Alex Morgan",
        email: "alex@example.com",
        time: "18:00",
      }),
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      /reservation request received/i,
    );
  });

  it("updates availability when the date changes", async () => {
    const user = userEvent.setup();
    render(<BookingForm {...props} />);
    await user.clear(screen.getByLabelText(/choose date/i));
    await user.type(screen.getByLabelText(/choose date/i), "2026-01-05");
    expect(props.onDateChange).toHaveBeenCalledWith("2026-01-05");
  });
});
