# ONFOOT: Product Requirements Document

## Overview
- Product: ONFOOT, an online sports court booking system
- Platforms: Web (desktop and mobile browsers)
- Sports: Futsal, pickleball, basketball and cricket (futsal built first)
- Status: Draft
- Date: 10 December 2026

## Background
Players often book courts by phone or message. They may have to call several courts, and manual records can lead to the same slot being given to two teams.

## Objective
A reliable, easy-to-use web application where players find free slots and book a court, with no double booking.

## Users
- Player: searches courts, books slots, joins a membership
- Court owner: adds courts, sets prices, confirms bookings
- Admin: approves court owners

## Epics 
1. Player Management: registration, login, membership
2. Booking Management: view slots, book a slot, view bookings
3. Court Management: add courts, choose the sport, set prices and times
4. Administration: approve owners and courts

## Key Requirements
- A court slot cannot be booked twice (checked on the server).
- Each court is listed under a sport, and players can filter by sport.
- A court is listed only after its owner is approved.
- Members receive offers, for example every sixth game free.

## Out of Scope
- Native Android and iOS apps
- Online payment

## Assumptions 
- Players have internet access and a web browser.
- Court owners are willing to manage bookings online.
