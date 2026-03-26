// Interactivity for GTools Template

document.addEventListener('DOMContentLoaded', () => {
    const quickActionBtn = document.getElementById('quickActionBtn');
    const quickModal = document.getElementById('quickModal');
    const closeModal = document.getElementById('closeModal');
    
    // --- Tenant Switcher Logic ---
    const tenantSwitcher = document.getElementById('tenantSwitcher');
    const tenantDropdown = document.getElementById('tenantDropdown');
    const currentTenantName = document.getElementById('currentTenantName');

    if (tenantSwitcher) {
        tenantSwitcher.addEventListener('click', (e) => {
            // Prevent closing when clicking items inside dropdown
            if (e.target.closest('.tenant-item')) {
                const item = e.target.closest('.tenant-item');
                const name = item.getAttribute('data-name');
                if (name) {
                    currentTenantName.textContent = name;
                    document.querySelectorAll('.tenant-item').forEach(i => i.classList.remove('active'));
                    item.classList.add('active');
                }
                tenantDropdown.style.display = 'none';
                return;
            }
            
            const isVisible = tenantDropdown.style.display === 'flex';
            tenantDropdown.style.display = isVisible ? 'none' : 'flex';
            e.stopPropagation();
        });
    }

    // Close on outside click
    document.addEventListener('click', () => {
        if (tenantDropdown) tenantDropdown.style.display = 'none';
        if (quickModal) quickModal.style.display = 'none';
    });

    // --- Quick Action Modal Logic ---
    if (quickActionBtn) {
        quickActionBtn.addEventListener('click', (e) => {
            quickModal.style.display = 'flex';
            e.stopPropagation();
        });
    }

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            quickModal.style.display = 'none';
        });
    }

    // Modal internal click stop propagation
    if (quickModal) {
        quickModal.querySelector('.modal').addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    // CMD + K Shortcut
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            if (quickModal) quickModal.style.display = 'flex';
        }
    });

    // --- Quick Action Form Logic ---
    const typeIncome = document.getElementById('typeIncome');
    const typeExpense = document.getElementById('typeExpense');
    const transactionForm = document.getElementById('quickTransactionForm');
    const todayInput = document.getElementById('todayDate');

    if (todayInput) {
        todayInput.valueAsDate = new Date();
    }

    const typeStaff = document.getElementById('typeStaff');
    const standardFields = document.getElementById('standardFields');
    const staffFields = document.getElementById('staffFields');
    const amountLabel = document.getElementById('amountLabel');

    if (typeIncome && typeExpense && typeStaff) {
        const resetTabs = () => {
            [typeIncome, typeExpense, typeStaff].forEach(btn => {
                btn.style.background = 'transparent';
                btn.style.color = 'var(--text-secondary)';
            });
            standardFields.style.display = 'block';
            staffFields.style.display = 'none';
            amountLabel.textContent = 'Importe (€)';
        };

        typeIncome.addEventListener('click', () => {
            resetTabs();
            typeIncome.style.background = 'var(--success)';
            typeIncome.style.color = 'white';
        });

        typeExpense.addEventListener('click', () => {
            resetTabs();
            typeExpense.style.background = 'var(--accent-red)';
            typeExpense.style.color = 'white';
        });

        typeStaff.addEventListener('click', () => {
            resetTabs();
            typeStaff.style.background = '#2563EB'; // Blue for staff
            typeStaff.style.color = 'white';
            standardFields.style.display = 'none';
            staffFields.style.display = 'block';
            amountLabel.textContent = 'Gasto Extra (€)';
        });
    }

    if (transactionForm) {
        transactionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = transactionForm.querySelector('button[type="submit"]');
            const originalContent = btn.innerHTML;
            
            // Visual feedback
            btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Guardando...';
            btn.style.opacity = '0.7';
            
            setTimeout(() => {
                btn.innerHTML = '<i class="fa-solid fa-check"></i> ¡Guardado!';
                btn.style.background = 'var(--success)';
                
                setTimeout(() => {
                    quickModal.style.display = 'none';
                    btn.innerHTML = originalContent;
                    btn.style.background = '';
                    btn.style.opacity = '';
                    transactionForm.reset();
                    if (todayInput) todayInput.valueAsDate = new Date();
                }, 1000);
            }, 1500);
        });
    }
});
