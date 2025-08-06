package fit.cvut.cz.model.dto

import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank

data class LoginDTO(
    @field:NotBlank(message = "Email cannot be blank")
    @field:Email(message = "Email should be valid")
    var email: String? = null,

    @field:NotBlank(message = "Password cannot be blank")
    var password: String? = null
)