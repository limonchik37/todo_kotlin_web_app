package fit.cvut.cz.model.dto

data class JwtResponseDTO(
    var accessToken: String?  = null,
    var refreshToken: String? = null
)