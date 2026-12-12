import React from "react";

export default function page() {
  return (
    <div className="min-h-screen bg-[#121614] text-white animate-pulse">
      {/* Navbar Skeleton */}
      <div className="sticky top-0 z-50 flex flex-row items-center justify-between border-b border-[#2A2E2B] bg-[#0a0a0a] px-4 py-2 lg:px-16 lg:py-4">
        {/* Logo and Brand */}
        <div className="flex flex-row items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#2A2E2B] bg-[#1F2320] animate-pulse">
            <div className="h-3.5 w-5 rounded bg-[#2A2E2B]" />
          </div>

          <div className="h-4 w-24 rounded bg-[#2A2E2B] animate-pulse sm:w-28" />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex flex-row items-center gap-6">
          {[1, 2, 3, 4, 5, 6, 7].map((item) => (
            <div
              key={item}
              className="h-4 w-14 rounded bg-[#2A2E2B] animate-pulse"
            />
          ))}
        </div>

        {/* Desktop Resume Button */}
        <div className="hidden lg:block">
          <div className="flex h-9 w-28 items-center justify-center gap-2 rounded-lg border border-[#2A2E2B] bg-[#1F2320] animate-pulse">
            <div className="h-3.5 w-3.5 rounded bg-[#2A2E2B]" />
            <div className="h-3.5 w-12 rounded bg-[#2A2E2B]" />
          </div>
        </div>

        {/* Mobile and Tablet Actions */}
        <div className="flex flex-row items-center gap-4 lg:hidden">
          {/* Resume Button */}
          <div className="flex h-8 items-center justify-center gap-1 rounded-lg border border-[#2A2E2B] bg-[#1F2320] px-2 sm:h-10 sm:px-4 animate-pulse">
            <div className="h-3 w-3 rounded bg-[#2A2E2B] sm:h-4 sm:w-4" />
            <div className="h-3 w-10 rounded bg-[#2A2E2B] sm:w-12" />
          </div>

          {/* Menu Button */}
          <div className="flex h-8 w-9 items-center justify-center rounded-lg border border-[#2A2E2B] bg-[#1F2320] sm:h-10 sm:w-10 animate-pulse">
            <div className="h-4 w-4 rounded bg-[#2A2E2B] sm:h-5 sm:w-5" />
          </div>
        </div>
      </div>

      <main className="">
        {/* Intro Skeleton */}
        <section className="flex flex-col px-6 py-10 space-y-10  gap-y-8 lg:gap-8 lg:flex-row lg:items-center lg:px-16">
          <div className="space-y-4 lg:w-1/2 m-0">
            <div className={`flex items-center  gap-3 `}>
              <div className="h-8 w-48 rounded bg-[#2A2E2B]" />
              <div className="h-8 w-48 rounded bg-[#2A2E2B]" />
            </div>
            <div className="h-48 space-y-2">
              <div className="h-10 w-4/5 rounded bg-[#2A2E2B]" />
              <div className="h-10 w-3/5 rounded bg-[#2A2E2B]" />
              <div className="h-10 w-2/5 rounded bg-[#2A2E2B]" />
              <div className="h-10 w-4/5 rounded bg-[#2A2E2B]" />
            </div>
            <div className="h-24 space-y-2">
              <div className="h-5 w-full rounded bg-[#2A2E2B]" />
              <div className="h-5 w-4/5 rounded bg-[#2A2E2B]" />
              <div className="h-5 w-2/5 rounded bg-[#2A2E2B]" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-full rounded bg-[#2A2E2B]" />
              <div className="h-4 w-1/5 rounded bg-[#2A2E2B]" />
            </div>
            <div className="flex gap-x-4 ">
              <div className="h-11 w-44 rounded-lg bg-[#2A2E2B]" />
              <div className="h-11 w-44 rounded-lg bg-[#2A2E2B]" />
              <div className="h-11 w-12 rounded-lg bg-[#2A2E2B]" />
              <div className="h-11 w-12 rounded-lg bg-[#2A2E2B]" />
            </div>
          </div>

          <div className="h-96 rounded-xl lg:w-1/2 bg-[#181B19] border border-[#2A2E2B]" />
        </section>
        <hr className="border-[#A0A89E] border-opacity-20" />

        {/* About Skeleton */}
        <section className="px-6 py-10 space-y-10 flex flex-col  gap-y-8 lg:gap-8 lg:flex-row lg:items-center lg:px-16">
          <div className="space-y-5 lg:w-1/2 m-0">
            {/* Section Heading */}
            <div className="space-y-3">
              <div className="h-4 w-24 rounded bg-[#2A2E2B] animate-pulse" />
              <div className="h-8 sm:h-10 w-4/5 sm:w-3/5 rounded bg-[#2A2E2B] animate-pulse" />
            </div>
            <div className="space-y-2">
              <div className="h-5 w-full rounded bg-[#2A2E2B]" />
              <div className="h-5 w-full rounded bg-[#2A2E2B]" />
              <div className="h-5 w-3/4 rounded bg-[#2A2E2B]" />
              <div className="h-5 w-1/4 rounded bg-[#2A2E2B]" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-full rounded bg-[#2A2E2B]" />
              <div className="h-4 w-4/5 rounded bg-[#2A2E2B]" />
              <div className="h-4 w-1/5 rounded bg-[#2A2E2B]" />
            </div>
            <div className="h-4 w-4/5 rounded bg-[#2A2E2B]" />
          </div>
          <div className="h-72 lg:w-1/2 rounded-xl bg-[#181B19] border border-[#2A2E2B]" />
        </section>
        <hr className="border-[#A0A89E] border-opacity-20" />

        {/* Experience Skeleton */}
        <section className="px-6 py-10 space-y-8 lg:px-16">
          {/* Section Heading */}
          <div className="space-y-3">
            <div className="h-4 w-24 rounded bg-[#2A2E2B] animate-pulse" />
            <div className="h-8 sm:h-10 w-4/5 sm:w-3/5 rounded bg-[#2A2E2B] animate-pulse" />
          </div>

          {/* Timeline */}
          <div className="relative border-l-2 border-[#2A2E2B] pl-5 sm:pl-10">
            {/* Timeline Dot */}
            <span className="absolute -left-[7px] sm:-left-[7px] top-7 h-3 w-3 rounded-full bg-[#2A2E2B] animate-pulse" />

            {/* Experience Card */}
            <div className="rounded-xl border border-[#2A2E2B] bg-[#181B19] p-4 shadow-lg sm:p-6 space-y-5">
              {/* Role, Team, Company and Duration */}
              <div className="md:flex md:items-center md:justify-between gap-4">
                <div className="space-y-3">
                  <div className="h-6 sm:h-7 w-48 sm:w-64 rounded bg-[#2A2E2B] animate-pulse" />

                  {/* Team Badge */}
                  <div className="h-6 w-24 rounded-full bg-[#2A2E2B] animate-pulse" />

                  {/* Company */}
                  <div className="h-5 w-40 sm:w-48 rounded bg-[#2A2E2B] animate-pulse" />
                </div>

                {/* Duration - Desktop and Tablet */}
                <div className="hidden md:block">
                  <div className="h-4 w-48 rounded bg-[#2A2E2B] animate-pulse" />
                </div>
              </div>

              {/* Duration - Mobile */}
              <div className="md:hidden">
                <div className="h-4 w-44 rounded bg-[#2A2E2B] animate-pulse" />
              </div>

              {/* Experience Description Lines */}
              <div className="space-y-2">
                <div className="h-3.5 sm:h-4 w-full rounded bg-[#2A2E2B] animate-pulse" />
                <div className="h-3.5 sm:h-4 w-full sm:w-11/12 rounded bg-[#2A2E2B] animate-pulse" />
                <div className="h-3.5 sm:h-4 w-4/5 sm:w-3/4 rounded bg-[#2A2E2B] animate-pulse" />
              </div>

              {/* Divider */}
              <div className="border-t border-[#303431]" />

              {/* Project Accordions */}
              <div className="space-y-3">
                {/* Project 1 - Expanded */}
                <div className="overflow-hidden rounded-xl border border-[#2A2E2B]">
                  {/* Accordion Header */}
                  <div className="flex items-center justify-between gap-4 px-3 py-4 sm:px-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-5 rounded bg-[#2A2E2B] animate-pulse" />
                        <div className="h-3 w-24 rounded bg-[#2A2E2B] animate-pulse" />
                      </div>
                      <div className="h-5 w-40 sm:w-52 rounded bg-[#2A2E2B] animate-pulse" />
                    </div>
                    <div className="h-5 w-5 shrink-0 rounded bg-[#2A2E2B] animate-pulse" />
                  </div>

                  {/* Expanded Content */}
                  <div className="border-t border-[#303431] px-3 py-4 sm:px-4 space-y-4">
                    {/* Project Description */}
                    <div className="space-y-2">
                      <div className="h-3.5 w-full rounded bg-[#2A2E2B] animate-pulse" />
                      <div className="h-3.5 w-4/5 rounded bg-[#2A2E2B] animate-pulse" />
                    </div>

                    {/* Bullet Point Skeletons */}
                    <div className="space-y-3">
                      {Array.from({ length: 7 }).map((_, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#2A2E2B] animate-pulse" />
                          <div className="flex-1 space-y-2">
                            <div className="h-3.5 w-full rounded bg-[#2A2E2B] animate-pulse" />
                            {i % 2 === 0 && (
                              <div className="h-3.5 w-3/4 rounded bg-[#2A2E2B] animate-pulse" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Remaining Project Accordions */}
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-4 rounded-xl border border-[#2A2E2B] px-3 py-4 sm:px-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-5 rounded bg-[#2A2E2B] animate-pulse" />
                        <div className="h-3 w-24 rounded bg-[#2A2E2B] animate-pulse" />
                      </div>
                      <div className="h-5 w-40 sm:w-52 rounded bg-[#2A2E2B] animate-pulse" />
                    </div>
                    <div className="h-5 w-5 shrink-0 rounded bg-[#2A2E2B] animate-pulse" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <hr className="border-[#A0A89E] border-opacity-20" />

        {/* Projects Skeleton */}
        <section className="flex flex-col gap-y-8 px-6 py-10 lg:px-16">
          {/* Section Heading */}
          <div className="space-y-2">
            <div className="h-4 w-28 rounded bg-[#2A2E2B] animate-pulse" />
            <div className="h-8 sm:h-10 w-4/5 sm:w-3/5 rounded bg-[#2A2E2B] animate-pulse" />
          </div>

          {/* Projects Grid */}
          <div className="space-y-8 lg:grid lg:grid-cols-2 lg:gap-8 lg:space-y-0">
            {/* Project 1 - Student Space Rentals */}
            <div className="overflow-hidden rounded-xl border border-[#2A2E2B] shadow-lg">
              {/* Project Screenshot */}
              <div className="m-2 h-36 overflow-hidden rounded-xl bg-[#2A2E2B] animate-pulse" />

              {/* Project Content */}
              <div className="h-full space-y-4 bg-[#181B19] px-3 py-4 sm:px-4">
                <div className="space-y-2">
                  <div className="h-3 w-24 rounded bg-[#2A2E2B] animate-pulse" />
                  <div className="h-6 w-3/4 rounded bg-[#2A2E2B] animate-pulse" />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <div className="h-3.5 w-full rounded bg-[#2A2E2B] animate-pulse" />
                  <div className="h-3.5 w-full rounded bg-[#2A2E2B] animate-pulse" />
                  <div className="h-3.5 w-4/5 rounded bg-[#2A2E2B] animate-pulse" />
                </div>

                {/* Project Points */}
                <div className="space-y-3">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#2A2E2B] animate-pulse" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3.5 w-full rounded bg-[#2A2E2B] animate-pulse" />
                        <div className="h-3.5 w-3/4 rounded bg-[#2A2E2B] animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-3">
                  {[20, 20, 24, 20].map((width, i) => (
                    <div
                      key={i}
                      className="h-7 rounded-full border border-[#2A2E2B] bg-[#202522] animate-pulse"
                      style={{ width: `${width * 4}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Project 2 - QuizGK */}
            <div className="overflow-hidden rounded-xl border border-[#2A2E2B] shadow-lg">
              {/* Project Screenshot */}
              <div className="m-2 h-36 overflow-hidden rounded-xl bg-[#2A2E2B] animate-pulse" />

              {/* Project Content */}
              <div className="h-full space-y-4 bg-[#181B19] px-3 py-4 sm:px-4">
                <div className="space-y-2">
                  <div className="h-3 w-24 rounded bg-[#2A2E2B] animate-pulse" />
                  <div className="h-6 w-2/5 rounded bg-[#2A2E2B] animate-pulse" />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <div className="h-3.5 w-full rounded bg-[#2A2E2B] animate-pulse" />
                  <div className="h-3.5 w-full rounded bg-[#2A2E2B] animate-pulse" />
                  <div className="h-3.5 w-4/5 rounded bg-[#2A2E2B] animate-pulse" />
                </div>

                {/* Project Points */}
                <div className="space-y-3">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#2A2E2B] animate-pulse" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3.5 w-full rounded bg-[#2A2E2B] animate-pulse" />
                        <div className="h-3.5 w-3/4 rounded bg-[#2A2E2B] animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-3">
                  {[20, 20, 20, 24, 20].map((width, i) => (
                    <div
                      key={i}
                      className="h-7 rounded-full border border-[#2A2E2B] bg-[#202522] animate-pulse"
                      style={{ width: `${width * 4}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Project 3 - Personal Portfolio */}
            <div className="overflow-hidden rounded-xl border border-[#2A2E2B] shadow-lg lg:col-span-2 lg:grid lg:grid-cols-2">
              {/* Project Screenshot */}
              <div className="m-2 h-36 overflow-hidden rounded-xl bg-[#2A2E2B] animate-pulse lg:mx-4 lg:my-6 lg:h-auto lg:min-h-[300px]" />

              {/* Project Content */}
              <div className="h-full space-y-4 bg-[#181B19] px-3 py-4 sm:px-4">
                <div className="space-y-2">
                  <div className="h-3 w-24 rounded bg-[#2A2E2B] animate-pulse" />
                  <div className="h-6 w-3/4 rounded bg-[#2A2E2B] animate-pulse" />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <div className="h-3.5 w-full rounded bg-[#2A2E2B] animate-pulse" />
                  <div className="h-3.5 w-full rounded bg-[#2A2E2B] animate-pulse" />
                  <div className="h-3.5 w-4/5 rounded bg-[#2A2E2B] animate-pulse" />
                </div>

                {/* Project Points */}
                <div className="space-y-3">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#2A2E2B] animate-pulse" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3.5 w-full rounded bg-[#2A2E2B] animate-pulse" />
                        <div className="h-3.5 w-3/4 rounded bg-[#2A2E2B] animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-3">
                  {[20, 20, 24, 24, 28].map((width, i) => (
                    <div
                      key={i}
                      className="h-7 rounded-full border border-[#2A2E2B] bg-[#202522] animate-pulse"
                      style={{ width: `${width * 4}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <hr className="border-[#A0A89E] border-opacity-20" />

        {/* Skills Skeleton */}
        <section className=" px-6 py-10 space-y-8 flex flex-col gap-y-8  lg:px-16">
          {/* Section Heading */}
          <div className="space-y-2">
            <div className="h-4 w-28 rounded bg-[#2A2E2B] animate-pulse" />
            <div className="h-8 sm:h-10 w-4/5 sm:w-3/5 rounded bg-[#2A2E2B] animate-pulse" />
          </div>

          {/* Skills Grid */}
          <div className="space-y-8 md:grid md:grid-cols-2 md:gap-8 md:space-y-0">
            {/* Left Column - First 5 Cards */}
            <div className="space-y-8">
              {/* Core Frontend */}
              <div className="rounded-xl bg-[#131614] border border-[#2A2E2B] shadow-lg p-4 space-y-4">
                <div className="h-6 w-36 rounded bg-[#2A2E2B] animate-pulse" />
                <div className="flex flex-wrap gap-3">
                  {[20, 28, 16, 12, 24, 20].map((width, i) => (
                    <div
                      key={i}
                      className="h-7 rounded-full bg-[#202522] border border-[#2c322e] animate-pulse"
                      style={{ width: `${width * 4}px` }}
                    />
                  ))}
                </div>
              </div>

              {/* UI and Styling */}
              <div className="rounded-xl bg-[#131614] border border-[#2A2E2B] shadow-lg p-4 space-y-4">
                <div className="h-6 w-32 rounded bg-[#2A2E2B] animate-pulse" />
                <div className="flex flex-wrap gap-3">
                  {[24, 16, 28, 20, 18].map((width, i) => (
                    <div
                      key={i}
                      className="h-7 rounded-full bg-[#202522] border border-[#2c322e] animate-pulse"
                      style={{ width: `${width * 4}px` }}
                    />
                  ))}
                </div>
              </div>

              {/* Frontend Concepts */}
              <div className="rounded-xl bg-[#131614] border border-[#2A2E2B] shadow-lg p-4 space-y-4">
                <div className="h-6 w-40 rounded bg-[#2A2E2B] animate-pulse" />
                <div className="flex flex-wrap gap-3">
                  {[24, 32, 36, 20, 22].map((width, i) => (
                    <div
                      key={i}
                      className="h-7 rounded-full bg-[#202522] border border-[#2c322e] animate-pulse"
                      style={{ width: `${width * 4}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Last 2 Cards */}
            <div className="mt-8 space-y-8 md:mt-0">
              {/* Basic Backend */}
              <div className="rounded-xl bg-[#131614] border border-[#2A2E2B] shadow-lg p-4 space-y-4">
                <div className="h-6 w-32 rounded bg-[#2A2E2B] animate-pulse" />
                <div className="flex flex-wrap gap-3">
                  {[20, 24, 20].map((width, i) => (
                    <div
                      key={i}
                      className="h-7 rounded-full bg-[#202522] border border-[#2c322e] animate-pulse"
                      style={{ width: `${width * 4}px` }}
                    />
                  ))}
                </div>
              </div>

              {/* Currently Learning */}
              <div className="rounded-xl bg-[#131614] border border-[#2A2E2B] shadow-lg p-4 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="h-6 w-36 rounded bg-[#2A2E2B] animate-pulse" />
                  <div className="h-4 w-20 rounded bg-[#2A2E2B] animate-pulse" />
                </div>
                <div className="flex flex-wrap gap-3">
                  {[24, 20].map((width, i) => (
                    <div
                      key={i}
                      className="h-7 rounded-full bg-[#202522] border border-[#2c322e] animate-pulse"
                      style={{ width: `${width * 4}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <hr className="border-[#A0A89E] border-opacity-20" />
        {/* Education and Certifications Skeleton */}
        <section className="px-6 m-0 py-10 space-y-8 lg:space-y-0  lg:px-16 grid md:grid-cols-2 gap-6 ">
          <div className="space-y-8">
            {/* Section Heading */}
            <div className="space-y-3">
              <div className="h-4 w-24 rounded bg-[#2A2E2B] animate-pulse" />
              <div className="h-8 sm:h-10 w-4/5 sm:w-3/5 rounded bg-[#2A2E2B] animate-pulse" />
            </div>

            <div className="h-52 rounded-xl bg-[#181B19] border border-[#2A2E2B]" />
          </div>
          <div className="space-y-8">
            {" "}
            {/* Section Heading */}
            <div className="space-y-3">
              <div className="h-4 w-24 rounded bg-[#2A2E2B] animate-pulse" />
              <div className="h-8 sm:h-10 w-4/5 sm:w-3/5 rounded bg-[#2A2E2B] animate-pulse" />
            </div>
            <div className="h-52 rounded-xl bg-[#181B19] border border-[#2A2E2B]" />
          </div>
        </section>
        <hr className="border-[#A0A89E] border-opacity-20" />

        {/* Contact Skeleton */}
        <section className="px-6 py-10 lg:px-16">
          <div className="rounded-lg border border-[#2A2E2B] bg-[#181B19] px-4 py-4 space-y-5 lg:h-52">
            {/* Contact Heading and Description */}
            <div className="space-y-2">
              {/* Contact Label */}
              <div className="h-4 w-16 rounded bg-[#2A2E2B] animate-pulse" />

              {/* Main Heading */}
              <div className="h-8 sm:h-10 w-4/5 sm:w-3/5 rounded bg-[#2A2E2B] animate-pulse" />

              {/* Description */}
              <div className="space-y-2 pt-1">
                <div className="h-3.5 sm:h-4 w-full rounded bg-[#2A2E2B] animate-pulse" />
                <div className="h-3.5 sm:h-4 w-full sm:w-4/5 rounded bg-[#2A2E2B] animate-pulse" />
              </div>
            </div>

            {/* Contact Action Buttons */}
            <div className="space-y-2.5 lg:flex lg:items-center lg:gap-8 lg:space-y-0">
              {/* Email Button */}
              <div className="h-10 w-full rounded-lg bg-[#2A2E2B] animate-pulse lg:w-56 shrink-0" />

              {/* LinkedIn and GitHub - Mobile and Tablet */}
              <div className="flex gap-2 lg:hidden">
                <div className="h-10 w-full rounded-lg bg-[#1F2320] animate-pulse" />
                <div className="h-10 w-full rounded-lg bg-[#1F2320] animate-pulse" />
              </div>

              {/* LinkedIn and GitHub - Desktop */}
              <div className="hidden h-10 w-56 shrink-0 rounded-lg bg-[#1F2320] animate-pulse lg:block" />
              <div className="hidden h-10 w-56 shrink-0 rounded-lg bg-[#1F2320] animate-pulse lg:block" />

              {/* Download Resume Button */}
              <div className="h-10 w-full rounded-lg bg-[#1F2320] animate-pulse lg:w-56 shrink-0" />
            </div>
          </div>
        </section>
      </main>
      <footer>
        {/* Footer Skeleton */}
        <div className="flex flex-col space-y-4 border-t border-t-[#2A2E2B] px-4 py-2 lg:flex-row lg:items-center lg:justify-between lg:space-y-0 lg:px-16 lg:py-4">
          {/* Name */}
          <div className="h-4 w-64 max-w-full rounded bg-[#2A2E2B] animate-pulse" />

          {/* Social Links */}
          <div className="flex items-center gap-8">
            <div className="h-4 w-12 rounded bg-[#2A2E2B] animate-pulse" />
            <div className="h-4 w-16 rounded bg-[#2A2E2B] animate-pulse" />
            <div className="h-4 w-12 rounded bg-[#2A2E2B] animate-pulse" />
          </div>
        </div>
      </footer>
    </div>
  );
}
