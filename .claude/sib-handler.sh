#!/bin/bash
# SIB Command Handler - Activates multi-agent company
# Usage: ./sib-handler.sh "SIB says I want <product description>"

INPUT="$1"

# Normalize input
SIB_PATTERN="SIB says i want"

if [[ "$INPUT" =~ ^"${SIB_PATTERN,,}" ]]; then
    PRODUCT_IDEA=$(echo "$INPUT" | sed -E 's/^SIB says i want //i' | tr '[:upper:]' '[:lower:]' | sed 's/[^a-z0-9 ]/_/g')

    # Create fresh task directory for this product
    mkdir -p ".claude/tasks/$PRODUCT_IDEA"
    mkdir -p ".claude/department-output/$PRODUCT_IDEA"
    mkdir -p "designs/$PRODUCT_IDEA"
    mkdir -p "content/$PRODUCT_IDEA"
    mkdir -p "reports/$PRODUCT_IDEA"

    # Initialize task file
    cat > ".claude/tasks/$PRODUCT_IDEA/task.md" << EOF
# Product: $(echo "$INPUT" | sed 's/[0-9]//g' | sed 's/_/ /g' | sed 's/  */ /g')
Status: GRILLING_AGAINST
Deadline: [Your Go/No-Go Decision]

## Grill Cycle Started
All 12 departments have been briefed. Awaiting synthesized report.

EOF

    # Create output placeholder files
    touch ".claude/department-output/$PRODUCT_IDEA/{researcher,developer,designer,copywriter,adsmanager,closer,followuper,accountant,analyst,tester,security,support}.md"

    echo "✅ SIB Command Activated!"
    echo "Product: $(echo "$INPUT" | sed 's/^[SIB]//i' | sed 's/[0-9]//g')"
    echo "Departments alerted: 12 agents"
    echo "Output directory: .claude/department-output/$PRODUCT_IDEA/"
    echo ""
    echo "Manager will now:
    1. Dispatch all agents in parallel
    2. Collect their specialized reports
    3. Synthesize integrated proposal
    4. Present consolidated report to you

    ⏳ Agent reports will appear in .claude/department-output/$PRODUCT_IDEA/"

    # Signal to Claude that grill cycle is starting
    echo "🔄 GRILL CYCLE INITIATED"
else
    echo "❓ Unrecognized SIB pattern"
    echo "Use format: SIB says I want <product description>"
fi