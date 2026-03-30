# Project Context

## Overview
This project is a beginner-friendly React Native app built with Expo.
It is designed to be lightweight for development on a lower-spec machine and easy to test on a real Android phone using Expo Go.

## Goal
The goal of this app is to provide a simple cross-platform starting point that can be used for both Android and iOS from the same codebase.

## Current App
The current app is a small task manager called "Pocket Tasks".
It allows the user to:
- add a task
- view a list of tasks
- mark a task as completed by tapping it

## Tech Stack
- Expo
- React Native
- React

## Development Approach
- Use Expo for a lighter setup instead of a full native Android/iOS toolchain
- Preview and test mainly on an Android phone using Expo Go
- Keep the code simple and beginner-friendly
- Preserve cross-platform compatibility for Android and iOS

## Important Notes
- The project lives in `c:\Users\User\Desktop\ReactNative`
- Main app UI is in `App.js`
- App entry point is `index.js`
- Web preview may require running `npx expo start --web`
- Android phone preview uses Expo Go and the Expo QR code

## Next Possible Improvements
- delete tasks
- edit tasks
- save tasks locally so they remain after app restart
- add multiple screens
- improve styling and layout
