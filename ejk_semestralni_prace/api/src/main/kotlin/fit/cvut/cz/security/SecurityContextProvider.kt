package fit.cvut.cz.security

import fit.cvut.cz.model.Role

interface SecurityContextProvider {
    fun getAuthentication(): Authentication?

    fun getUserId(): Long?

    fun getUserRole(): Role?
}