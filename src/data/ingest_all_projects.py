import os
import re
from pathlib import Path

WORKSPACE_ROOT = Path("C:/Users/DELL/OneDrive/Desktop/PROJECTS")
KNOWLEDGE_DIR = WORKSPACE_ROOT / "personal-ai-clone/src/data/knowledge"

EXCLUDE_DIRS = {
    "node_modules", ".next", "venv", ".git", "env", "__pycache__", 
    "dist", "build", ".idea", ".vscode", "personal-ai-clone"
}

def scan_project_structure(dir_path: Path, max_depth=2, current_depth=0):
    """Recursively lists files and folders up to max_depth, excluding build/dependency dirs."""
    if current_depth > max_depth:
        return []
    
    entries = []
    try:
        for entry in os.scandir(dir_path):
            if entry.name in EXCLUDE_DIRS:
                continue
            if entry.is_dir():
                sub_entries = scan_project_structure(Path(entry.path), max_depth, current_depth + 1)
                entries.append(f"{'  ' * current_depth}- 📂 {entry.name}/")
                for sub in sub_entries:
                    entries.append(f"  {sub}")
            else:
                # Limit to common code files to prevent cluttering
                if entry.name.endswith(('.py', '.js', '.ts', '.tsx', '.html', '.css', '.json', '.sql', '.md')):
                    entries.append(f"{'  ' * current_depth}- 📄 {entry.name}")
    except Exception:
        pass
    return entries

def get_readme_content(project_dir: Path):
    """Finds and reads README file, returning its content."""
    for filename in ["README.md", "readme.md", "Readme.md", "README.txt", "readme.txt"]:
        readme_path = project_dir / filename
        if readme_path.exists() and readme_path.is_file():
            try:
                with open(readme_path, "r", encoding="utf-8", errors="ignore") as f:
                    return f.read()
            except Exception as e:
                return f"*Error reading README file: {str(e)}*"
    return None

def find_main_file_summary(project_dir: Path):
    """Finds and scans the main code file of a project to understand its function if README is missing."""
    main_files = ["main.py", "app.py", "index.js", "page.tsx", "index.html", "solve.py"]
    for filename in main_files:
        filepath = project_dir / filename
        if filepath.exists() and filepath.is_file():
            try:
                with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
                    content = f.read(1500) # read first 1500 characters
                    # Try to extract leading comments
                    comments = []
                    lines = content.splitlines()
                    for line in lines:
                        clean_line = line.strip()
                        if clean_line.startswith("#") or clean_line.startswith("//") or clean_line.startswith("*"):
                            comments.append(clean_line)
                        elif clean_line == "" and len(comments) > 0:
                            continue
                        elif len(comments) > 15:
                            break
                    if comments:
                        return "\n".join(comments)
                    return f"No documentation found. Main entry file `{filename}` detected with codebase starting as:\n```\n{content[:500]}\n```"
            except Exception:
                pass
    return "No documentation or README file found for this project."

def main():
    print("Scanning workspace projects...")
    output_lines = [
        "# Deep Dive Portfolio — Projects & Local Repositories\n",
        "This document contains a comprehensive breakdown of all local projects found in Jagadeesh's workspace directories, including their repository structures and README profiles.\n",
        "---"
    ]
    
    # List all subfolders in WORKSPACE_ROOT
    projects = []
    for entry in os.scandir(WORKSPACE_ROOT):
        if entry.is_dir() and entry.name not in EXCLUDE_DIRS:
            projects.append(Path(entry.path))
            
    projects.sort(key=lambda p: p.name.lower())
    
    for project_path in projects:
        project_name = project_path.name
        print(f"Processing project: {project_name}")
        
        output_lines.append(f"\n## Project: {project_name}")
        output_lines.append(f"* **Local Path:** `{project_path}`")
        
        # 1. Structure scan
        structure = scan_project_structure(project_path, max_depth=1)
        if structure:
            output_lines.append("\n### Codebase Directory Structure:")
            output_lines.append("```")
            output_lines.extend(structure[:25]) # cap at 25 entries to prevent token overflow
            if len(structure) > 25:
                output_lines.append("... (additional files omitted for brevity)")
            output_lines.append("```")
            
        # 2. Readme content
        readme = get_readme_content(project_path)
        if readme:
            output_lines.append("\n### Project Documentation (README):")
            output_lines.append(readme.strip())
        else:
            # Try to summarize from main file
            summary = find_main_file_summary(project_path)
            output_lines.append("\n### Codebase Summary (Auto-Generated):")
            output_lines.append(summary.strip())
            
        output_lines.append("\n---\n")
        
    # Write to target knowledge file
    os.makedirs(KNOWLEDGE_DIR, exist_ok=True)
    target_file = KNOWLEDGE_DIR / "projects_deep_dive.md"
    with open(target_file, "w", encoding="utf-8") as f:
        f.write("\n".join(output_lines))
        
    print(f"Ingestion scan completed! Saved to {target_file}")

if __name__ == "__main__":
    main()
