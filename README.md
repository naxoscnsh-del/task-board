# Task Board

A real-time task management board built with Next.js and Convex.

## Features

- ✨ Real-time updates via Convex
- 🎯 Three status columns: To Do, In Progress, Done
- 👥 Assign tasks to You or AI Assistant
- 🔍 Filter tasks by assignee
- 🖱️ Drag and drop to move tasks between columns
- 📝 Add, edit, and delete tasks

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Database**: Convex (real-time sync)
- **Styling**: Tailwind CSS
- **Drag & Drop**: @hello-pangea/dnd
- **Icons**: Lucide React

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set up Convex

```bash
# Initialize Convex (creates convex.json and convex/ directory)
npx convex dev

# This will prompt you to create a Convex project
# Follow the instructions in the terminal
```

### 3. Configure Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_CONVEX_URL=your_convex_deployment_url
```

Get your Convex URL from the Convex dashboard after running `npx convex dev`.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the task board.

## Project Structure

```
task-board/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with Convex provider
│   ├── page.tsx           # Home page with TaskBoard
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── TaskBoard.tsx      # Main board with columns
│   ├── Column.tsx         # Status column
│   ├── TaskCard.tsx       # Individual task card
│   └── AddTaskDialog.tsx  # Create task modal
├── convex/                # Convex backend
│   ├── schema.ts          # Database schema
│   └── tasks.ts           # Task CRUD functions
├── lib/
│   └── utils.ts           # Utility functions
└── package.json
```

## Usage

1. **Add a Task**: Click "Add Task" button, fill in details, assign to yourself or AI
2. **Move Tasks**: Drag and drop cards between columns
3. **Filter**: Use the dropdown to filter by assignee
4. **Delete**: Hover over a task and click the trash icon

## Schema

```typescript
// Convex tasks table
tasks: {
  title: string;
  description?: string;
  status: "todo" | "in_progress" | "done";
  assignee: "user" | "ai";
  createdAt: number;
  updatedAt: number;
}
```

## Deployment

### Deploy to Convex

```bash
npx convex deploy
```

### Deploy to Vercel

```bash
npm run build
# Or use Vercel CLI: vercel --prod
```

Make sure to add `NEXT_PUBLIC_CONVEX_URL` to your Vercel environment variables.

## License

MIT
