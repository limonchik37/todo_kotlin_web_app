package fit.cvut.cz.service

import fit.cvut.cz.model.Role
import fit.cvut.cz.model.dto.JwtResponseDTO
import fit.cvut.cz.model.dto.LoginDTO
import fit.cvut.cz.model.dto.RegistrationDTO
import fit.cvut.cz.model.dto.UserDTO
import fit.cvut.cz.model.entity.User
import fit.cvut.cz.model.mapper.UserMapper
import fit.cvut.cz.model.repository.UserRepository
import fit.cvut.cz.security.JwtProvider
import fit.cvut.cz.security.SecurityContextProvider
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.ws.rs.BadRequestException
import jakarta.ws.rs.NotFoundException

@ApplicationScoped
class UserService @Inject constructor(
    private val userRepo: UserRepository,
    private val jwtProvider: JwtProvider,
    private val securityContextProvider: SecurityContextProvider
) {
    fun getAll(): List<UserDTO> =
        userRepo.findAll().map(UserMapper::toDto)

    fun getById(id: Long): UserDTO =
        userRepo.findById(id)
            ?.let(UserMapper::toDto)
            ?: throw NotFoundException("User with id $id not found")

    fun create(dto: UserDTO): UserDTO {
        val entity = UserMapper.toEntity(dto)
        val saved = userRepo.create(entity)
        return UserMapper.toDto(saved)
    }

    fun update(id: Long, dto: UserDTO): UserDTO {
        val user = userRepo.findById(id)
            ?: throw NotFoundException("User with id $id not found")
        user.apply {
            username = dto.username
            email = dto.email
            password = dto.password
            photoUrl = dto.photoUrl
        }
        val updated = userRepo.update(user)
        return UserMapper.toDto(updated)
    }

    fun delete(id: Long) {
        userRepo.delete(id)
    }

    fun findByEmail(email: String): UserDTO =
        userRepo.findByEmail(email)
            .map(UserMapper::toDto)
            .orElseThrow { NotFoundException("User with email $email not found") }

    fun existsByEmail(email: String): Boolean =
        userRepo.existsByEmail(email)



    fun login(dto: LoginDTO): JwtResponseDTO {
        val email = dto.email ?: throw BadRequestException("Email is required")
        val pass  = dto.password ?: throw BadRequestException("Password is required")

        val user = userRepo.findByEmail(email)
            .orElseThrow { NotFoundException("User with email $email not found") }

        if (user.password != pass) {
            throw BadRequestException("Invalid credentials")
        }

        val accessToken  = jwtProvider.generateAccessToken(user)
        val refreshToken = jwtProvider.generateRefreshToken(user)
        return JwtResponseDTO(accessToken, refreshToken)
    }

    fun register(dto: RegistrationDTO): JwtResponseDTO {
        val email = dto.email ?: throw BadRequestException("Email is required")
        if (userRepo.existsByEmail(email)) {
            throw BadRequestException("Email $email is already taken")
        }

        val user = User().apply {
            username = dto.username
            this.email    = email
            password       = dto.password
            role           = Role.USER
        }
        val saved = userRepo.create(user)

        val accessToken  = jwtProvider.generateAccessToken(saved)
        val refreshToken = jwtProvider.generateRefreshToken(saved)
        return JwtResponseDTO(accessToken, refreshToken)
    }

}