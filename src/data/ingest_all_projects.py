import os
import re
from pathlib import Path

WORKSPACE_ROOT = Path("C:/Users/DELL/OneDrive/Desktop/PROJECTS")
KNOWLEDGE_DIR = WORKSPACE_ROOT / "personal-ai-clone/src/data/knowledge"

EXCLUDE_DIRS = {
    "node_modules", ".next", "venv", ".venv", ".git", "env", "__pycache__",
    "dist", "build", ".idea", ".vscode", ".vercel",
    "personal-ai-clone", "tailored_resumes", "OpenMontage"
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

def is_generic_readme(content: str) -> bool:
    """Detects boilerplate template READMEs (e.g., default Vite scaffold) so metadata fallback can enrich them."""
    stripped = content.strip()
    if not stripped:
        return True
    first_line = stripped.splitlines()[0].strip()
    return first_line in {"# React + Vite", "# React + TypeScript + Vite"} and "This template provides a minimal setup" in stripped

def get_readme_content(project_dir: Path):
    """Finds and reads README file, returning its content unless it is just a generic template."""
    for filename in ["README.md", "readme.md", "Readme.md", "README.txt", "readme.txt"]:
        readme_path = project_dir / filename
        if readme_path.exists() and readme_path.is_file():
            try:
                with open(readme_path, "r", encoding="utf-8", errors="ignore") as f:
                    content = f.read()
                if is_generic_readme(content):
                    return None
                return content
            except Exception as e:
                return f"*Error reading README file: {str(e)}*"
    return None

def find_main_file_summary(project_dir: Path):
    """Extracts metadata from index.html, package.json, requirements.txt, and entry files when README is missing."""
    summary_parts = []

    index_html = project_dir / "index.html"
    if index_html.exists() and index_html.is_file():
        try:
            html_text = index_html.read_text(encoding="utf-8", errors="ignore")
            title_match = re.search(r"<title>(.*?)</title>", html_text, re.I | re.S)
            desc_match = re.search(r'<meta[^>]+name=["\']description["\'][^>]+content=["\'](.*?)["\']', html_text, re.I | re.S)
            if title_match:
                summary_parts.append(f"* **App Title:** {title_match.group(1).strip()}")
            if desc_match:
                summary_parts.append(f"* **Description:** {desc_match.group(1).strip()}")
        except Exception:
            pass

    package_json = project_dir / "package.json"
    if package_json.exists() and package_json.is_file():
        try:
            import json
            pkg = json.loads(package_json.read_text(encoding="utf-8", errors="ignore"))
            deps = list((pkg.get("dependencies") or {}).keys())
            if deps:
                summary_parts.append(f"* **Key Dependencies:** {', '.join(deps[:15])}")
        except Exception:
            pass

    req_txt = project_dir / "requirements.txt"
    if req_txt.exists() and req_txt.is_file():
        try:
            reqs = [line.strip() for line in req_txt.read_text(encoding="utf-8", errors="ignore").splitlines() if line.strip() and not line.strip().startswith("#")]
            if reqs:
                summary_parts.append(f"* **Python Dependencies:** {', '.join(reqs[:15])}")
        except Exception:
            pass

    main_files = ["main.py", "app.py", "index.js", "page.tsx", "src/App.tsx", "src/App.jsx", "index.html", "solve.py"]
    for filename in main_files:
        filepath = project_dir / filename
        if filepath.exists() and filepath.is_file():
            try:
                with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
                    content = f.read(1500)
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
                        summary_parts.append("\n".join(comments))
                    else:
                        summary_parts.append(f"Main entry file `{filename}` detected:\n```\n{content[:500]}\n```")
                    break
            except Exception:
                pass

    if summary_parts:
        return "\n".join(summary_parts)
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
