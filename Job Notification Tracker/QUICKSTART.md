# Quick Start Guide

## Run the Application

```bash
cd job-tracker
npm install
npm run dev
```

If you see errors, run:
```bash
npm install react react-dom @vitejs/plugin-react
npm run dev
```

## Test the Flow

### 1. Test Checklist (Default Route)
- Navigate to: `http://localhost:5173/jt/07-test`
- Check all 10 test items
- Verify persistence after refresh

### 2. Proof Page
- Navigate to: `http://localhost:5173/jt/proof`
- Enter 3 valid URLs:
  - Lovable: `https://lovable.dev/projects/example`
  - GitHub: `https://github.com/username/repo`
  - Deployed: `https://example.vercel.app`
- Watch status badge change from "Not Started" → "In Progress" → "Shipped"
- Click "Copy Final Submission"

### 3. Ship Page
- Navigate to: `http://localhost:5173/jt/08-ship`
- If incomplete: See "Ship Locked" with requirements
- If complete: See "Project 1 Shipped Successfully."

## Reset Testing

```javascript
// In browser console:
localStorage.clear();
location.reload();
```

## Expected Behavior

✅ URL validation works
✅ Status changes only when conditions met
✅ Ship locked until all requirements complete
✅ Calm success message when shipped
✅ No existing logic broken
✅ Premium design maintained
