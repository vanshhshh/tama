"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const BookingSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  date: z.string().min(1, "Select a date"),
  time: z.string().min(1, "Select a time"),
  guests: z.string().min(1, "Select guests"),
});

type BookingValues = z.infer<typeof BookingSchema>;

const times = [
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
  "10:00 PM",
] as const;

const guests = ["1", "2", "3", "4", "5", "6", "7", "8"] as const;

export function BookingSection() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookingValues>({
    resolver: zodResolver(BookingSchema),
    defaultValues: { guests: "2" },
  });

  const onSubmit = async (values: BookingValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    toast.success("Request received", {
      description: `Table for ${values.guests} | ${values.date} | ${values.time}`,
    });
  };

  return (
    <section id="book" className="scroll-mt-28 pb-20 pt-16 sm:pb-28 sm:pt-24">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="max-w-2xl">
            <div className="text-xs tracking-[0.32em] text-white/55">BOOKING</div>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              Reserve your night.
            </h2>
            <p className="mt-4 text-white/70">
              Fast booking. Clean confirmation. Prime tables are limited after dark.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Badge variant="danger">Limited tables available tonight</Badge>
              <Badge variant="gold">Walk-ins subject to wait</Badge>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl sm:p-8">
            <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
              <input type="hidden" {...register("time")} />
              <input type="hidden" {...register("guests")} />

              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Your name" {...register("name")} />
                {errors.name ? (
                  <p className="text-xs text-red-200">{errors.name.message}</p>
                ) : null}
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" {...register("date")} />
                  {errors.date ? (
                    <p className="text-xs text-red-200">{errors.date.message}</p>
                  ) : null}
                </div>
                <div className="grid gap-2">
                  <Label>Time</Label>
                  <Select
                    onValueChange={(value) =>
                      setValue("time", value, { shouldValidate: true })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {times.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.time ? (
                    <p className="text-xs text-red-200">{errors.time.message}</p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-2">
                <Label>Guests</Label>
                <Select
                  defaultValue="2"
                  onValueChange={(value) =>
                    setValue("guests", value, { shouldValidate: true })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Guests" />
                  </SelectTrigger>
                  <SelectContent>
                    {guests.map((count) => (
                      <SelectItem key={count} value={count}>
                        {count}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.guests ? (
                  <p className="text-xs text-red-200">{errors.guests.message}</p>
                ) : null}
              </div>

              <Button type="submit" disabled={isSubmitting} className="mt-2 w-full">
                {isSubmitting ? "Sending..." : "Confirm Booking"}
              </Button>
              <p className="text-xs text-white/55">
                Demo form. Connect to your booking system, WhatsApp, or email in production.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

