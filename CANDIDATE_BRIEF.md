# Candidate Assessment Brief — ShopLite Bug Hunt & UI Fix

## 1. Overview & Schedule

You have just joined the frontend team maintaining **ShopLite**, a Product Inventory Manager dashboard. QA has logged **6 bug tickets** that need to be resolved before release.

| Phase | Duration | What Happens |
| :--- | :---: | :--- |
| **Briefing & Setup** | 5 mins | Confirm environment, disable AI extensions, pick your track, review tickets. |
| **Hands-On Debugging & Fixing** | 55 mins | Reproduce and fix as many QA tickets as you can in your chosen track. |
| **1-on-1 Code Walkthrough** | 15 mins | Walk your assessor through your fixes, explain root causes, and answer follow-up questions. |

> **Important:** You do **not** have to fix all 6 tickets to do well. Clean, accurate fixes you can clearly explain are valued much more than rushed or partial guesswork.

---

## 2. Rules & Allowed Resources

- **Allowed:**
  - Browser DevTools (Elements, Console, Network, Responsive Device Toolbar)
  - Official documentation (e.g., [MDN Web Docs](https://developer.mozilla.org/), [React Docs](https://react.dev/))
  - Standard Google searches for syntax or error messages
- **Strictly Prohibited:**
  - AI coding assistants or chatbots (**ChatGPT, Claude, Gemini, GitHub Copilot, Cursor AI, Windsurf, Codeium, Tabnine, etc.**)
  - Asking another person for help or copying pre-written solutions
- **Setup Check:**
  - Disable/sign out of any AI IDE extensions before starting.
  - Do not modify `mockApi.js` (treat it as a simulated backend API).
  - Do not install extra third-party UI or form libraries; solve the bugs using standard React/JS/CSS already in the starter.

---

## 3. Reported QA Tickets

Work through the tickets in any order you prefer. Each ticket describes the **observed symptom**, **steps to reproduce**, and **expected behavior**.

---

### TICKET-01: Dashboard layout breaks and overflows on mobile & tablet screens
- **Area:** CSS / Responsive Layout
- **Steps to Reproduce:**
  1. Open the app in Chrome DevTools Device Toolbar (test around `375px` mobile width and `768px` tablet width).
- **Observed Behavior:**
  - The page overflows horizontally, requiring side-scrolling.
  - The summary stat cards, filter toolbar, and product grid stay locked in wide fixed-width columns and clip/overlap poorly on smaller viewports.
- **Expected Behavior:**
  - The layout adapts smoothly across desktop, tablet, and mobile screens with **no horizontal overflow**.
  - Header actions, summary stats, filter controls, and product cards wrap/reflow cleanly into fewer columns on narrower screens.

---

### TICKET-02: Search is case-sensitive and ignores active Category / Stock filters
- **Area:** Filtering & Search Logic
- **Steps to Reproduce:**
  1. Type `mouse` (all lowercase) into the search bar.
  2. Next, select **Audio** in the Category dropdown, then type `USB` into the search bar.
- **Observed Behavior:**
  - Searching `mouse` returns **0 products**, even though `"Wireless Mouse"` exists.
  - Selecting Category **Audio** and searching `USB` displays `"USB-C Multiport Hub"` (an **Accessories** item), ignoring the selected Category and Stock filters.
- **Expected Behavior:**
  - Search matches both **Product Name** and **SKU** **case-insensitively** (and ignores accidental leading/trailing spaces).
  - Search, Category filter, and Stock Status filter all work **together** (AND logic) at the same time.

---

### TICKET-03: Quick stock (`+` / `-`) buttons fail to update the UI immediately and allow negative stock
- **Area:** State Management & Controls
- **Steps to Reproduce:**
  1. Click the `+` or `-` button on any product card.
  2. Find an item with `0` stock (e.g., `"USB-C Multiport Hub"`) and click `-`, then type something in the search bar to trigger a refresh.
- **Observed Behavior:**
  - Clicking `+` or `-` does not immediately update the displayed stock count, stock badge, or summary stats.
  - Clicking `-` when stock is `0` allows the stock quantity to drop below zero (`-1`, `-2`, etc.).
- **Expected Behavior:**
  - Clicking `+` or `-` immediately updates the product's stock number, stock status badge (`In Stock` / `Low Stock` / `Out of Stock`), and the top summary metrics.
  - Stock can **never** go below `0`, and the `-` button should be disabled when stock is `0`.

---

### TICKET-04: "Add Product" form reloads the page, accepts invalid data, and saves numeric values as strings
- **Area:** Forms, Validation & Data Types
- **Steps to Reproduce:**
  1. Click **+ Add Product**, fill out valid details, and click **Save Product**.
  2. Try submitting with empty fields, a price of `0` or `-10`, or negative stock (`-5`).
  3. After adding a product, click `+` on its stock button and check **Total Inventory Value**.
- **Observed Behavior:**
  - Submitting the form triggers a full browser page reload (losing newly added items).
  - Empty or negative values are not blocked with clear validation feedback.
  - Price and stock values are saved as strings instead of numbers, breaking stock increments and total inventory calculations.
- **Expected Behavior:**
  - Submitting adds the new product cleanly **without reloading the page**.
  - Validate before saving and show clear inline error message(s) for:
    - Product Name is required (non-empty)
    - SKU is required (non-empty)
    - Price must be a valid number greater than `0`
    - Initial Stock must be a valid integer `>= 0`
  - `price` and `stock` are stored as actual numbers so card rendering, stock `+`/`-`, and summary totals all work accurately.

---

### TICKET-05: Missing initial loading state and broken network error handling
- **Area:** Async Data Fetching & UI States
- **Steps to Reproduce:**
  1. Hard-refresh the page and watch the content area carefully during the first ~650ms.
  2. Click the **Simulate Network Error** button in the top-right header.
- **Observed Behavior:**
  - On initial load, `"No products found"` flashes briefly before the loading indicator appears.
  - Clicking **Simulate Network Error** causes an unhandled error in the console, leaves the loading spinner stuck forever, and shows no error message or way to recover.
- **Expected Behavior:**
  - Initial load starts directly in the **Loading** state (no false `"No products found"` flash).
  - When a fetch fails, stop loading and display the error panel with a clear message **and a working "Try Again" / "Retry" button** that reloads the inventory cleanly.
  - Retrying or clicking **Reload Data** clears any previous error state and restores the product list.

---

### TICKET-06: Top summary dashboard metrics show incorrect calculations
- **Area:** Derived Data & Formatting
- **Steps to Reproduce:**
  1. Load the default 8 products and check **Total Inventory Value** and **Low Stock** in the top summary bar.
- **Observed Behavior:**
  - **Total Inventory Value** only adds up single unit prices instead of factoring in how many units are in stock, and displays unformatted decimals (e.g., floating-point artifacts).
  - **Low Stock** displays `5` instead of `3` because it mistakenly counts Out-of-Stock (`0` stock) items as Low Stock too.
- **Expected Behavior:**
  - **Total Inventory Value** equals the sum of `price * stock` across all products, formatted cleanly as currency with 2 decimal places (e.g., `$3,926.51`).
  - **Low Stock** counts **only** products where `stock > 0` and `stock <= 5`.
  - **Out of Stock** counts products where `stock === 0`.

---

## 4. Bonus Challenge: Hidden Bugs (Optional)

While testing the app, you may notice **2 additional bugs** that QA did not file tickets for yet!

- If you find and fix either (or both), briefly describe what you found and how you fixed it in **[SUBMISSION_NOTES.md](./SUBMISSION_NOTES.md)** for bonus credit.
- Prioritize the 6 reported QA tickets first before hunting for hidden bugs.

---

## 5. Submission Checklist (Last 3 Minutes)

Before your 55 minutes end:

1. Test your fixes in the browser (desktop + mobile viewport in DevTools, plus Console tab for errors).
2. Complete **[SUBMISSION_NOTES.md](./SUBMISSION_NOTES.md)**.
3. Commit your changes to your local branch (we will use `git diff` during your 15-minute walkthrough):
   ```bash
   git status
   git add .
   git commit -m "Fix ShopLite inventory QA tickets"
   ```
4. Submit your work privately following your facilitator's instruction:
   - **Zip your project folder** (named `FirstName_LastName_ShopLite.zip`, **excluding `node_modules/`**) and upload it to the facilitator's private submission form/Drive link (or USB drive for F2F).
   - **Do NOT open a Pull Request or push your solution to a public GitHub fork**, so the assessment stays fair for other applicants.
