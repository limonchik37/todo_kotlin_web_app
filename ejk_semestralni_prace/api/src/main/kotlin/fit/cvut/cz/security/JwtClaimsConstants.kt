package fit.cvut.cz.security

interface JwtClaimsConstants {
    companion object {
        const val USER_ID_KEY: String = "userId"
        const val USER_ROLE_KEY: String = "role"
        const val CREATED_AT_KEY: String = "createdAt"
        const val TYPE_KEY: String = "type"
    }
}