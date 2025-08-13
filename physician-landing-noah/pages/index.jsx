
import React from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Check, Calendar, Shield, LineChart, Building2 } from "lucide-react";
import { motion } from "framer-motion";

const ADVISOR_NAME = "Noah Lonergan — Financial Representative";
const ADVISOR_TITLE = "Financial Services for Physicians";
const LICENSE_LINE = "MA Life & Annuities Producer";
const PHONE = "(774) 349-1305";
const EMAIL = "nlonergan@ft.newyorklife.com";
const CALENDLY_URL = "https://outlook.office.com/book/NoahLonerganwithNewYorkLife@nylagy.onmicrosoft.com/?ismsaljsauthenabled";
const HEADSHOT_URL = "data:image/jpeg;base64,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";

export default function Home() {
  return (
    <div className="min-h-screen text-neutral-900 bg-neutral-50">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={HEADSHOT_URL} alt="Advisor headshot" className="h-10 w-10 rounded-xl object-cover border" />
            <div>
              <div className="font-semibold leading-tight">{ADVISOR_NAME}</div>
              <div className="text-xs text-neutral-500">{LICENSE_LINE}</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#focus" className="hover:underline">For Physicians</a>
            <a href="#process" className="hover:underline">Our Process</a>
            <a href="#proof" className="hover:underline">Why Work With Us</a>
            <a href="#book" className="hover:underline">Book Intro</a>
          </nav>
          <div className="hidden md:block">
            <Button asChild>
              <a href="#book">Book 20‑Minute Intro</a>
            </Button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.07),transparent_40%),radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.07),transparent_40%)]" />
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-30 bg-gradient-to-tr from-indigo-200 to-teal-100" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-30 bg-gradient-to-tr from-indigo-200 to-teal-100" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <motion.div initial={ opacity: 0, y: 14 } animate={ opacity: 1, y: 0 } transition={ duration: 0.6 }>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Clear, compliant financial guidance for busy physicians.
            </h1>
            <p className="mt-5 text-lg text-neutral-600 max-w-prose">
              We help attendings, residents, fellows, and practice owners make confident decisions on protection and
              accumulation strategies—without the jargon or pressure. Book a short conversation to see if we’re a fit.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button size="lg" asChild>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer">
                  <Calendar className="mr-2 h-5 w-5" /> Book 20‑Minute Intro
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#checklist">Get the Physician Finance Checklist</a>
              </Button>
            </div>
            <div className="mt-4 text-sm text-neutral-500">
              {PHONE && (<span className="mr-3">Call: {PHONE}</span>)}
              <span>Email: {EMAIL}</span>
            </div>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {["No investment advice (no Series 6/7/63/65)", "Fiduciary‑minded, ethics‑first", "Massachusetts compliant", "Backed by a Fortune 100 mutual life insurer"].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="h-4 w-4 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={ opacity: 0, y: 14 } animate={ opacity: 1, y: 0 } transition={ duration: 0.6, delay: 0.1 }>
            <Card id="book" className="shadow-2xl border-neutral-200 lg:-mt-10">
              <CardHeader>
                <CardTitle className="text-2xl">Book your 20‑minute intro</CardTitle>
                <p className="text-sm text-neutral-500">No cost. No obligation. Designed for physicians.</p>
              </CardHeader>
              <CardContent>
                <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="first">First name</Label>
                      <Input id="first" name="first" placeholder="Jane" required />
                    </div>
                    <div>
                      <Label htmlFor="last">Last name</Label>
                      <Input id="last" name="last" placeholder="Doe" required />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Work email</Label>
                    <Input id="email" type="email" name="email" placeholder="jane.doe@hospital.org" required />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="role">Your role</Label>
                      <select id="role" name="role" className="w-full border rounded-md h-10 px-3">
                        <option>Attending</option>
                        <option>Resident</option>
                        <option>Fellow</option>
                        <option>Practice owner</option>
                        <option>Other clinician</option>
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="time">Preferred time (ET)</Label>
                      <Input id="time" name="time" placeholder="Tue 7:30pm" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="practice">Hospital/Practice</Label>
                    <Input id="practice" name="practice" placeholder="MGH / Private clinic" />
                  </div>
                  <div>
                    <Label htmlFor="goals">Top priority</Label>
                    <Textarea id="goals" name="goals" placeholder="e.g., disability income, term life, buy‑sell, college funding, retirement income" />
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <input id="consent" type="checkbox" required className="mt-1" />
                    <label htmlFor="consent" className="text-neutral-600">
                      You agree to be contacted by phone, text, or email regarding insurance products and services. Consent is not a condition of purchase.
                    </label>
                  </div>
                  <div className="flex gap-3">
                    <Button type="submit" className="flex-1">Request Intro Call</Button>
                    <Button asChild variant="outline">
                      <a href={CALENDLY_URL} target="_blank" rel="noreferrer">Or pick a time</a>
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <footer className="bg-white border-t border-neutral-200 mt-12">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-neutral-600">
          <div className="md:flex items-start justify-between gap-6">
            <div className="max-w-prose">
              <div className="font-semibold">{ADVISOR_NAME}</div>
              <div>{ADVISOR_TITLE}</div>
              <div className="mt-1">{LICENSE_LINE}</div>
              <div className="mt-1">Insurance products offered through New York Life Insurance Company and its affiliates (NY, NY).</div>
              <div className="mt-1">I am not licensed to offer or provide securities or investment advisory services. Nothing herein is tax or legal advice.</div>
            </div>
            <div className="mt-6 md:mt-0">
              <div>Boston • Cape Cod • Nantucket • Martha’s Vineyard</div>
              <div className="mt-1">{EMAIL}</div>
              {PHONE && <div>{PHONE}</div>}
            </div>
          </div>
          <div className="mt-8 text-xs text-neutral-500">
            © {new Date().getFullYear()} {ADVISOR_NAME}. All rights reserved. This site does not collect protected health information (PHI).
          </div>
        </div>
      </footer>
    </div>
  );
}
