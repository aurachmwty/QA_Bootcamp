describe('Fitur Login OrangeHRM', () => {

  beforeEach(() => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  })

  // 1. login berhasil, assertion cek URL
  it('TC-LGN-01 - Login dengan username dan password valid', () => {
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/dashboard')
  })

  // 2. login password gagal, assertion cek pesan error
  it('TC-LGN-02 - Login dengan password salah', () => {
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('salah123')
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-alert-content-text').should('contain', 'Invalid credentials')
  })

  // 3. login username gagal, assertion cek pesan error
  it('TC-LGN-03 - Login dengan username salah', () => {
    cy.get('input[name="username"]').type('UserTidakAda')
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-alert-content-text').should('contain', 'Invalid credentials')
  })

  // 4. login username dikosongkan, assertion pesan validasi required
  it('TC-LGN-04 - Login dengan username dikosongkan', () => {
    cy.get('input[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-input-field-error-message').should('contain', 'Required')
  })

  // 5. login password dikosongkan, assertion pesan validasi required
    it('TC-LGN-05 - Login dengan password dikosongkan', () => {
    cy.get('input[name="username"]').type('Admin')
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-input-field-error-message').should('contain', 'Required')
  })

  // 6. kolom kosong, assertion cek jumlah pesan "Required"
  it('TC-LGN-06 - Username dan password sama-sama kosong', () => {
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-input-field-error-message').should('have.length', 2)
  })

  // 7. password bersifat case sensitive, mengecek pesan error
  it('TC-LGN-07 - Login dengan password case sensitive', () => {
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('ADMIN123')
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-alert-content-text').should('contain', 'Invalid credentials')
  })

  // 8. cek atribut elemen, tanpa klik Login
  it('TC-LGN-08 - Kolom password menyembunyikan karakter', () => {
    cy.get('input[name="password"]').type('admin123')
    cy.get('input[name="password"]').should('have.attr', 'type', 'password')
  })

  // 9. login pakai tombol Enter
  it('TC-LGN-09 - Login menggunakan tombol Enter', () => {
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('admin123{enter}')
    cy.url().should('include', '/dashboard')
  })

  // 10. klik tautan berdasarkan teksnya
  it('TC-LGN-10 - Tautan Forgot your password membuka halaman reset', () => {
    cy.contains('Forgot your password?').click()
    cy.url().should('include', 'requestPasswordResetCode')
  })

  // 11. reset password dengan username dikosongkan
    it('TC-LGN-11 - Reset password dengan username dikosongkan', () => {
    cy.contains('Forgot your password?').click()
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-input-field-error-message').should('contain', 'Required')
  })

  // 12. reset password dengan username salah
  it('TC-LGN-12 - Reset password dengan username salah', () => {
    cy.contains('Forgot your password?').click()
    cy.get('input[name="username"]').type('UserTidakAda')
    cy.get('button[type="submit"]').click()
    cy.contains('Reset Password link sent successfully').should('be.visible')
  })

})