import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { Party, CreatePartyDto, PartyType } from '../../../core/models/party.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-parties',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './parties.component.html',
  styleUrl: './parties.component.css'
})
export class PartiesComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  parties: Party[] = [];
  partyForm: FormGroup;
  showForm = false;
  isEditMode = false;
  currentId: number | null = null;
  activeFilter: 'CUSTOMER' | 'SUPPLIER' | 'BOTH' = 'BOTH';

  constructor() {
    this.partyForm = this.fb.group({
      name: ['', Validators.required],
      type: ['CUSTOMER', Validators.required],
      email: ['', [Validators.email]],
      phone: [''],
      address: ['']
    });
  }

  ngOnInit(): void { this.loadParties(); }

  loadParties(filter: any = 'BOTH') {
    this.activeFilter = filter;
    const typeParam = filter === 'BOTH' ? undefined : filter;
    this.api.getParties(typeParam).subscribe(data => this.parties = data);
  }

  submit() {
    if (this.partyForm.invalid) return;
    const request = this.isEditMode && this.currentId
      ? this.api.updateParty(this.currentId, this.partyForm.value)
      : this.api.createParty(this.partyForm.value);

    request.subscribe({
      next: () => {
        Swal.fire('Success', 'Profile saved successfully', 'success');
        this.loadParties(this.activeFilter);
        this.closeForm();
      }
    });
  }

  edit(p: Party) {
    this.isEditMode = true;
    this.showForm = true;
    this.currentId = p.id;
    this.partyForm.patchValue(p);
  }

  remove(id: number) {
    Swal.fire({
      title: 'Are you sure?',
      text: "The record will be deactivated (Soft Delete).",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e53e3e',
      confirmButtonText: 'Yes, deactivate'
    }).then((res) => {
      if (res.isConfirmed) {
        this.api.deleteParty(id).subscribe(() => {
          Swal.fire('Deactivated', '', 'success');
          this.loadParties(this.activeFilter);
        });
      }
    });
  }

  closeForm() {
    this.showForm = false;
    this.isEditMode = false;
    this.currentId = null;
    this.partyForm.reset({ type: 'CUSTOMER' });
  }
}

